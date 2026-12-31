// HPJ34 sculpture substrate. Its erosion coordinates and bronze hardware depend on
// the original deck and cab sections, independent of the HJV83 production tooling.
import {SHAPES05B} from './road05b.js?v=2';
import {tailor,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
const key='designer-hjv83',L=4.44,F=.93,WB=2.84,Z=F+WB,base=SHAPES05B.deora2;
const shape=fit({...base,front:F,length:L,ownDoors:true,arches:[[.371,.012,0,1],[.371,.012,0,1]],trimming:['#291d4c','#160e30'],cabin:{...base.cabin,margin:[.98,.88],frit:.91,quarter:1.47,drop:.085,trim:.010,base:.775,roof:.62,round:.15},
 body:base.body.map(([d,yc,yh,w])=>[d,yc-.048,yh-.036,w+.022-.069*(1-smooth(d/.449))]),
 roof:[[.13,.876],[.226,1.068],[.36,1.226],[.527,1.356],[.688,1.417],[.906,1.453],[1.119,1.451],[1.309,1.424],[1.436,1.375],[1.513,1.255],[1.589,1.057],[1.641,.965]],
 sweep:[.314,.126],nose:[[.184,.068],[.245,.022],[.335,.012],[.404,.027],[.469,.034],[.56,.018],[.672,.007],[.744,.024],[.791,.056]],
 bonnet(d,x,{yc,yh,f}){const out=smooth((.701-Math.abs(x))/.077)*smooth((d-1.495)/.18)*(1-smooth((d-4.16)/.184));return mix(yc+(yh-yc)*f*f,.796,out);},
 sideWidth(d,y,{w,t,top,axles}){const mid=smooth((d-1.24)/.18)*(1-smooth((d-3.28)/.30));return w-.025-.043*unit((y-.70)/.28)**2-.022*mid*bump(y-.45,.17)+.021*mid*smooth((.28-y)/.06)+lipOver(axles,d,y,top,.017)-.008*t;},
 hem:(d,o)=>Math.max(o,.185)},[.33,.33])(WB);
export const pack=tailor(key,{shape,wheel:five,parts:t=>{
 const {g,dz,hi,close,hero,screen,pane,rail,prow,stern,side,twin,grid,range,line,blob,beam,rod,drum,paint,PAINT,ink,satin}=t;
 const cast=(x,rows,e=4)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?24:close?14:hi?8:6,sub:1,c:paint,m:PAINT});
 // Rounded lips follow the arched face and wrap under the two corner lamps.
 beam(prow,.713,[[.188,-.003],[.207,.021],[.241,.027],[.257,.002]],x=>[.017*smooth((x-.50)/.22),0,1],[paint,PAINT]);
 twin(()=>{
  blob(prow,[[0,.481,.625],[.336,.485,.622],[.449,.501,.597],[.489,.535,.57]],ink,satin,.014,{n:hi?16:6,across:3,r0:0,r1:.023});
  blob(prow,[[0,.513,.594],[.347,.517,.586],[.436,.53,.57]],paint,PAINT,.023,{n:hi?16:6,across:3,r0:0,r1:.034});
  blob(prow,[[0,.304,.405],[.166,.318,.396],[.230,.339,.37]],ink,satin,.012,{n:hi?12:5,across:2,r0:0,r1:.02});
  blob(prow,[[.519,.657,.742],[.635,.631,.748],[.801,.654,.716]],paint,PAINT,.014,{n:hi?16:6,across:3,r0:.044,r1:.049,rim:close?[.01,ink,satin,.014]:null});
  blob(side,[[2.883,.593,.63],[2.94,.55,.743],[3.022,.563,.822],[3.053,.622,.825]],ink,satin,.009,{n:hi?14:5,across:3,r0:.03,r1:.02});
  if(hi){
   line(side,[[1.58,.844],[1.612,.534],[1.659,.36],[2.762,.36],[2.871,.54]],.005,ink,satin,.006);
   line(side,[[1.593,.853],[2.477,.872],[2.968,.894]],.009,paint,PAINT,.011);
   // Continuous oval surround on the cab, with a raised lower sill.
   const oval=range(close?42:19,u=>{
    const a=2*Math.PI*u,d=.903+.434*Math.cos(a);
    const y=Math.min(rail(d)[1]-.021,1.171+.156*Math.sin(a)+.086*Math.cos(a));
    const [x,h,z]=pane(d,y);
    return [x+.008,h,z];
   });
   g.tube(oval,.018,.018,{c:paint,m:PAINT,sides:close?7:4});
   const edge=range(close?36:16,u=>{
    const a=Math.PI*u,q=screen(0,.495+.427*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.69,.934*Math.sin(a)**.54);
    return [q[0],q[1]+.006,q[2]-.008];
   });
   g.tube(edge,.011,.011,{c:ink,m:satin,sides:close?6:4});
  }
  // Two chamfered longboards with twin swept skegs, nose under the cab lip.
  const x=.323;
  cast(x,[[1.533,.036,.837,.877],[1.631,.369,.824,.931],[1.873,.502,.817,.925],[2.225,.541,.803,.912],[2.868,.524,.804,.916],[3.316,.424,.818,.931],[3.568,.36,.83,.96],[3.643,.293,.846,.973]]);
  for(const a of [-1,1])cast(x+a*.097,[[3.141,.034,.886,.941],[3.253,.044,.901,1.011],[3.352,.042,.917,1.051],[3.42,.035,.925,1.04],[3.448,.024,.934,.961]],3);
  // A curved roll hoop leaves the engine visible beneath its crown.
  const hoop=range(close?20:8,u=>{
   const a=u*Math.PI/2;
   return [.701*Math.sin(a),.906+.223*Math.cos(a),dz(3.802+.048*Math.sin(a))];
  });
  g.tube(hoop,.073,.065,{sides:hero?14:close?10:6,c:paint,m:PAINT});
  if(hi)for(let j=0;j<3;j++){
   const a=.116+j*.177;
   drum([a,.931,4.052],'y',[[.083,-.126],[.078,.011],[.086,.046],[.072,.064],[.035,.048],[.001,.035]],paint,PAINT,close?14:7);
   rod([[a,.99,4.125],[a,.979,4.211],[a,.886,4.258]],.042,paint,PAINT,close?8:5);
  }
  blob(stern,[[.574,.585,.779],[.669,.559,.769],[.841,.607,.727]],paint,PAINT,.019,{n:hi?12:6,across:3,r0:.05,r1:.044});
  for(let j=0;j<2;j++){
   const a=.154+j*.293;
   blob(stern,[[a-.118,.377,.625],[a+.118,.377,.625]],ink,satin,.016,{n:hi?8:4,across:2,r0:.016,r1:.016});
   if(hi)for(let k=0;k<5;k++)line(stern,[[a-.104,.401+k*.046],[a+.104,.401+k*.046]],.012,paint,PAINT,.032);
  }
 });
 cast(0,[[3.698,.965,.761,.887],[3.94,1.103,.748,.907],[4.249,1.065,.792,.887]]);
}});
