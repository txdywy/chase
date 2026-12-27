// 1968 original Redline castings. Body stations were reconstructed from the
// original US Camaro and HK Mustang side/three-quarter photographs. Do not
// reuse the 2020/2022 RLC replicas: their wheel, fascia, and trim details differ.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const cam='vintage-6208-us-blue-black',mus='vintage-6206-hk-red';
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.max(0,Math.min(1,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),bump=(x,w)=>Math.exp(-((x/w)**2));
const cuts=[[0,.03,.06,.10,.15,.22,.30,.38,.46,.54,.62,.70,.78,.86,.93,1],[0,.06,.13,.22,.34,.48,.62,.76,.89,1]];
const C_HOOD=[[0,.13],[.60,.13],[.67,.21],[.70,.46],[.70,1.39],[.67,1.52],[0,1.55]];
const M_HOOD=[[0,.075],[.59,.075],[.65,.15],[.665,.37],[.65,1.29],[.61,1.38],[0,1.40]];
export const shapes={
 [cam]:{front:.825,length:4.60,fairing:.075,crisp:.013,clearance:.030,ownDoors:true,
 shoulder:[.082,.070],sill:.298,flare:[0,.42,.57],sidewall:[.008,.008],
 shoulderAt(d){return [.082-.042*(1-smooth(d/.24))-.035*(1-smooth((4.60-d)/.30)),.070-.034*(1-smooth(d/.24))-.032*(1-smooth((4.60-d)/.32))];},
 body:[[0,.755,.738,.886],[.07,.805,.790,.905],[.22,.855,.830,.923],[.43,.881,.856,.935],[.825,.920,.894,.957],[1.20,.944,.904,.962],[1.56,.955,.900,.958],[2.07,.954,.891,.960],[2.72,.956,.913,.962],[2.95,.969,.940,.985],[3.22,.982,.964,1.007],[3.45,.984,.971,1.012],[3.65,.982,.970,1.007],[3.92,.967,.952,.975],[4.28,.936,.917,.928],[4.48,.909,.893,.899],[4.60,.880,.862,.878]],
 nose:[[.27,.125],[.34,.060],[.41,.025],[.50,.012],[.65,.005],[.75,.012]],tail:[[.31,.115],[.39,.048],[.48,.018],[.58,0],[.73,.008],[.86,.025]],sweep:[.052,.042],
 roof:[[1.59,1.052],[1.76,1.162],[1.91,1.286],[2.06,1.370],[2.22,1.410],[2.48,1.426],[2.80,1.424],[3.06,1.406],[3.21,1.363],[3.42,1.256],[3.57,1.170],[3.77,1.065]],pull:.060,
 cabin:{a:1.59,b:2.05,c:3.20,d:3.80,base:.730,roof:.555,door:2.82,quarter:3.10,taper:.48,crown:.045,round:.070,blend:.20,margin:[.925,.78],trim:.017,chrome:false,pillarless:true,sideOpen:true,frit:.90,paint:'#111113',matt:true},
 seat:2.43,trimming:['#e0d0ae','#b4a589',true],cuts,
 bonnet(d,x,{yc,yh,f}){const lid=smooth((d-.12)/.04)*(1-smooth((d-1.52)/.04)),scoop=.043*smooth((d-.74)/.16)*(1-smooth((d-1.28)/.13))*smooth((.125-Math.abs(x-.235))/.048);return yc+(yh-yc)*f*f+.010*bump(x,.032)*lid+scoop;},
 sideWidth(d,y,{w,t,top,axles}){let lip=0;for(const [a,r] of axles){const a0=Math.hypot(d-a,Math.max(0,y-r))-r;lip=Math.max(lip,.014*smooth((.055-a0)/.052)*smooth((top-y-.012)/.075));}const belt=y-mix(.785,.84,smooth((d-2.70)/.55));return w-.012+.017*bump(belt,.065)-.045*t*t+lip;},
 hem:(d,open)=>Math.max(open,.055*(1-smooth(d/.27)),.075*smooth((d-4.05)/.40)),floor:d=>mix(.275,.34,smooth((d-3.78)/.58))
 },
 [mus]:{thin:true,front:.745,length:4.51,fairing:.075,crisp:.014,clearance:.035,ownDoors:true,
 shoulder:[.079,.065],sill:.293,flare:[0,.38,.52],sidewall:[.006,.008],
 shoulderAt(d){return [.079-.041*(1-smooth(d/.26))-.034*(1-smooth((4.51-d)/.24)),.065-.030*(1-smooth(d/.26))-.030*(1-smooth((4.51-d)/.28))];},
 body:[[0,.770,.750,.817],[.06,.811,.777,.850],[.19,.854,.815,.880],[.42,.888,.851,.913],[.745,.930,.887,.941],[1.14,.950,.903,.957],[1.48,.959,.916,.962],[2.00,.949,.924,.951],[2.55,.942,.927,.949],[2.92,.958,.943,.968],[3.15,.980,.966,.986],[3.49,.987,.974,.997],[3.78,.980,.958,.980],[4.1,.948,.924,.958],[4.36,.906,.899,.915],[4.51,.864,.864,.874]],
 nose:[[.255,.140],[.32,.081],[.39,.035],[.47,.020],[.58,.014],[.70,.003],[.76,.013]],tail:[[.36,.143],[.45,.060],[.52,.027],[.64,.001],[.75,.012],[.86,.030]],
 sweep:[.045,.028],
 roof:[[1.55,1.050],[1.71,1.192],[1.89,1.311],[2.06,1.376],[2.31,1.403],[2.54,1.398],[2.78,1.375],[3.08,1.320],[3.31,1.257],[3.56,1.185],[3.85,1.106],[4.02,1.070]],pull:.056,
 cabin:{a:1.54,b:2.03,c:3.05,d:3.96,heel:.885,base:.738,roof:.588,door:2.75,quarter:3.10,drop:.110,crown:.033,round:.065,blend:.20,margin:[.93,.80],trim:.016,frit:.92,glassTint:'#5798ad',sideOpen:true},
 seat:2.38,trimming:['#dbddc4','#a8a994',true],cuts,
 bonnet(d,x,{yc,yh,f}){const lid=smooth((d-.07)/.04)*(1-smooth((d-1.39)/.04)),scoop=.078*smooth((d-.47)/.18)*(1-smooth((d-1.06)/.10))*smooth((.286-x)/.067)*(.52+.48*smooth(x/.041));return yc+(yh-yc)*f*f+lid*.009*bump(x,.038)+scoop;},
 sideWidth(d,y,{w,t,top,axles}){let lip=0;for(const [a,r] of axles){const q=Math.hypot(d-a,Math.max(0,y-r))-r;lip=Math.max(lip,.014*smooth((.066-q)/.060)*smooth((top-y-.012)/.07));}const scallop=smooth((d-1.2)/.38)*(1-smooth((d-2.90)/.10))*smooth((.797-y)/.07)*smooth((y-.46)/.16);return w-.012+.018*bump(y-.809,.09)-.040*t*t-.041*scallop+lip;},
 hem:(d,open)=>Math.max(open,.06*(1-smooth(d/.30)),.31*smooth((d-3.99)/.40)),floor:d=>mix(.276,.40,smooth((d-3.88)/.40))
 }
};
export const wheels={};
// Small/medium original 5-spoke chrome deep dish, rather than present-day
// oversized Real Riders. Each tire has a fine red ring outside the chrome hub.
for(const key of [cam,mus])wheels[key]={count:5,width:.028,lip:.028,twist:0,caliper:'#383738',dish:.029,polished:true,hub:true,bright:true,taper:[1.18,.88,1.00,1.22],cap:'#d7dbdc',front:{count:5,width:.026,lip:.026,dish:.023,twist:0,caliper:'#383738',polished:true,hub:true,bright:true,taper:[1.16,.90,1.0,1.20],cap:'#d7dbdc'}};
export function features(kit){
 const {C,CHROME,METAL,steel,red,LENS,LIGHT,seal,grille,enamel,grid,range,tint,lin}=kit,{shop}=clubTools(kit),{blade}=forms26(kit),{hoop}=parts26(kit);
 const chrome=[steel,CHROME],cast=lin('#b2b0a9'),zinc=C(.30,.63,.37),ink=lin('#111115'),matt=C(.3,.10,.36);
 function detail(ctx,camaro){
  const {g,G,hero,hi,far,paint,PAINT,bonnet,side,prow,stern,dz,screen,blob,line,twin}=ctx,{box,rod,drum}=shop(ctx),outline=camaro?C_HOOD:M_HOOD;
  const shut=tint(paint,.28), face=camaro?.77:.73;
  twin(()=>{
   // Early mold uses a modeled bright front bumper with an understated
   // integral grille and inset painted/cast lamps, not modern LED surfaces.
   blob(prow,[[-.02,.52,.735],[face-.04,.52,.735],[face,.54,.72]],ink,grille,.008,{n:hero?20:hi?10:5,across:hi?4:2,r0:0,r1:.025,rim:[.014,...chrome,.022]});
   if(hi)for(const y of [.55,.60,.65,.70])line(prow,[[0,y],[face-.04,y]],.0045,lin('#777775'),zinc,.019);
   if(camaro){for(const x of [.57,.69])blob(prow,[[x-.046,.574,.668],[x+.046,.574,.668]],cast,zinc,.022,{n:8,across:3,r0:.018,r1:.018});}
   else{const p=prow(.71,.63,.024);g.lathe(p,[[.079,0],[.079,.02],[.060,.021],[.003,.026]],{axis:'z',segs:hero?28:hi?14:8,c:cast,m:zinc});}
   blade(ctx,prow,0,hi?[[.408,-.010],[.420,.033],[.449,.049],[.476,.039],[.497,-.006]]:[[.408,0],[.449,.049],[.497,0]],...chrome,{end:1.015,tuck:.028});
   if(!far){
    line(bonnet,outline.slice(1,-1).map(([x,d])=>[d,x]),.0055,shut,seal,.003);
    const a=camaro?1.61:1.55,b=camaro?2.95:2.91;
    line(side,[[a,.953],[a+.012,.65],[a+.03,.350],[b-.04,.350],[b,.65],[b-.01,.95]],.0057,shut,seal,.004);
    if(hi)line(side,[[b-.27,.79],[b-.14,.79]],.010,cast,zinc,.012);
    // Molded side pipes are integral to the zinc base and visible under the sill.
    if(hi)for(let j=0;j<4;j++){const d=(camaro?1.46:1.40)+j*.071;rod([[.725,.31,d],[.817,.275,d+.045],[.876,.28,d+.058]],.024,cast,zinc,8);drum([.876,.28,d+.058],'x',[[.025,-.004],[.024,.008],[.015,.009],[.014,-.003]],cast,zinc,10);}
    if(hi&&camaro)line(bonnet,[[4.02,0],[4.02,.65],[4.43,.65]],.005,shut,seal,.002);
    // Period rear casting: small recessed lamp blocks. No separate LED decals.
    blob(stern,[[-.02,.62,.84],[.72,.62,.84],[.77,.65,.81]],camaro?ink:paint,camaro?matt:PAINT,.007,{n:hero?18:hi?9:5,across:hi?3:2,r0:0,r1:.020});
    if(camaro)blob(stern,[[.35,.68,.76],[.69,.68,.76]],red,LIGHT,.020,{n:9,across:3,r0:.01,r1:.01,rim:[.006,cast,zinc,.010]});
    else for(const x of [.52,.615,.71])blob((a,b,l)=>stern(x+b,a,l),[[.666,-.022,.022],[.786,-.020,.020]],red,LIGHT,.021,{n:8,across:2,r0:.006,r1:.006});
   }
   blade(ctx,stern,0,hi?[[.49,-.015],[.51,.032],[.54,.046],[.57,.039],[.59,-.012]]:[[.49,0],[.54,.046],[.59,0]],...chrome,{end:1.013,back:true,tuck:.025});
  });
  if(!far){box(0,.281,2.28,1.48,.030,2.78,cast,zinc);if(hi){for(const x of [-.48,.48])rod([[x,.27,1.72],[x,.27,3.89]],.026,cast,zinc,8);drum([0,.32,G.S.front+G.WB],'x',[[.025,-.20],[.11,-.08],[.12,0],[.11,.08],[.025,.20]],cast,zinc,12);}}
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],enamel);}
 }
 return {[cam]:ctx=>detail(ctx,true),[mus]:ctx=>detail(ctx,false)};
}
function openers(kit,{lid,tools}){
 const {C,CHROME,METAL,pair,lin}=kit,cast=lin('#bfc1bf'),zinc=C(.33,.55,.37),dark=lin('#4d4e4e');
 function bay(ctx,parts,camaro){
  const {g,bonnet,paint,PAINT}=ctx,{box,rod,drum,form}=tools(ctx),pts=camaro?C_HOOD:M_HOOD,edge=camaro?1.55:1.40,hinge=[7,0,bonnet(edge,0)[1]-.022,edge];
  lid(ctx,parts,{outline:pts,hinge,floor:.36,narrow:.57,from:.20,depth:.042,lining:[cast,zinc],ribs:[[.018,[[.12,.26],[.51,.28],[.52,edge-.19],[.12,edge-.10]]]]});
  // A simplified period die-cast engine part (not a replica of the modern RLC
  // hand-decorated engine). Large raised two covers and round air cleaner.
  box(0,.390,.76,.98,.028,1.02,cast,zinc);box(0,.50,edge-.09,1.02,.27,.045,cast,zinc);box(0,.50,.81,.50,.30,.78,cast,zinc);pair(g,()=>{form(.49,[[.38,.076,.39,.59],[.52,.090,.39,.68],[.74,.116,.39,.72],[.99,.106,.39,.69],[1.14,.073,.39,.59]],cast,zinc,{e:3.1,seg:14});form(.24,[[.49,.13,.62,.72],[.54,.18,.62,.78],[1.09,.18,.62,.78],[1.15,.13,.62,.72]],cast,zinc,{e:3,seg:16});for(let j=0;j<4;j++)rod([[.195+j*.031,.782,.57],[.195+j*.031,.782,1.075]],.006,cast,zinc,7);});
  drum([0,.805,.77],'y',[[.002,0],[.15,0],[.18,.025],[.18,.045],[.15,.055],[.001,.055]],cast,CHROME,24);
  box(0,.56,.29,.81,.26,.085,dark,zinc);box(-.43,.54,.39,.13,.13,.20,cast,zinc);
 }
 return {[cam]:(c,p)=>bay(c,p,true),[mus]:(c,p)=>bay(c,p,false)};
}
export const pack={shapes,wheels,features,openers};
