// HGW13 Elite 64 modified 1969 Mustang. Blue widened GT casting; the whole
// upper nose lifts off the toy, leaving the low splitter and wheel assemblies.
import {SHAPES13B} from './road13b.js?v=2';
import {tailor,lipOver} from './road100-tailor.js?v=1';
import {fit,motor,wipers} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
const key='elite-hgw13',L=4.705,F=.985,WB=2.743,Z=F+WB,base=SHAPES13B.mustang69;
const shape=fit({...base,length:L,front:F,sill:.132,arches:[[.353,.015,0,1],[.371,.015,0,1]],ownDoors:true,cabin:{...base.cabin,chrome:true,paint:null,cap:null,trim:.015},trimming:['#363a42','#25272e'],
 body:base.body.map(([d,yc,yh,w])=>[d,yc-.024,yh-.026,w+.056+.022*bump(d-F,.5)+.040*bump(d-Z,.45)]),
 roof:base.roof.map(([d,h])=>[d,h]),bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.046*bump(d-.87,.42)*(1-smooth((x-.28)/.24));},
 sideWidth(d,y,{w,t,top,axles}){return w-.025*unit((y-.72)/.23)**2-.036*smooth((.51-y)/.28)+.032*bump(d-Z,.47)+.020*bump(d-F,.48)+.018*smooth((d-1.30)/.24)*(1-smooth((d-3.16)/.16))*smooth((.27-y)/.08)+lipOver(axles,d,y,top,.024)-.005*t;},
 hem:(d,o)=>Math.max(o,.135),floor:()=>.145},[.322,.344])(WB);
const wheel={...five,count:6,width:.032,lip:.034,dish:.030,tone:'#5a5d65',cap:'#c8ccd0',caliper:'#32343a',taper:[1,.87,.87,1.13]};
const body=tailor(key,{shape,wheel,parts:t=>{
 const {g,dz,hi,far,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,eye,crate,trim,lights,joint,handle,wing,under,rod,drum,box,blob,disc,paint,PAINT,ink,clear,LENS,LIGHT,chrome,steel,METAL,grille,satin,gloss,silver,black:tblack}=t,black=[ink,satin],white=[paint,PAINT];
 // Replace the legacy stock nose with a long black recessed grille and two lamps.
 mouth(prow,[[-.022,.474,.670],[.38,.474,.671],[.61,.478,.655],[.68,.512,.632]],.005,black,.008);
 if(hi)crate(prow,.61,.480,.652,5,15,{l:.014,w:.003,c:[[.065,.071,.080],satin]});
 eye(.757,.574,.066,.013);
 twin(()=>{blob(prow,[[.756,.438,.458],[.835,.443,.462],[.869,.448,.460]],[.68,.67,.58],LENS,.004,{n:6,across:2,r0:.009,r1:.009});
  blob(prow,[[.57,.247,.357],[.68,.250,.354],[.84,.260,.335]],ink,satin,.009,{n:hi?10:5,across:3,r0:.015,r1:.015});
 });
 mouth(prow,[[-.02,.148,.337],[.38,.148,.337],[.55,.160,.322]],0,black,.011);
 // Thick blue apron and four silver splitter braces stay attached to the fixed chassis.
 const n=hero?20:hi?10:5;
 twin(()=>grid(g,range(n,u=>{const x=u*.98,d=.03+.14*smooth((x-.60)/.38);return [[x,.113,dz(d-.14)],[x,.122,dz(d-.16)],[x,.147,dz(d-.09)],[x,.151,dz(d+.18)]];}),ink,gloss,true));
 if(hi)twin(()=>{for(const x of [.20,.47])rod([[x,.125,-.08],[x+.02,.20,.015],[x+.035,.341,.17]],.020,...chrome,close?10:6);
  rod([[.83,.159,.12],[.94,.214,.27],[.96,.281,.44]],.024,paint,PAINT,6);});
 // Body-coloured wide skirt, sculpted lower side recess, fastback rear.
 joint(side,[[1.66,.833],[1.66,.282],[1.76,.202],[2.98,.202],[3.09,.818]],.004,t.tint(paint,.48));
 trim([[1.42,.20],[1.62,.16],[2.94,.16],[3.20,.25]],.018,white,.016);
 twin(()=>{blob(side,[[3.05,.255,.500],[3.13,.250,.502],[3.34,.300,.514]],ink,satin,.008,{n:hi?9:4,across:3,r0:.035,r1:.035});if(close)line(side,[[3.08,.27],[3.30,.31]],.012,...chrome,.012);});
 handle(2.70,.742);
 lights({front:[1.74,2.12],back:[3.06,3.62],belt:.854,post:[[2.91,2.91,.009]],w:.014,drop:.031,c:chrome});
 if(close)wipers(t,...black);
 mouth(stern,[[-.017,.449,.714],[.49,.449,.715],[.80,.466,.679]],.004,black,.009);
 twin(()=>{for(const x of [.445,.565,.685])blob((y,u,l)=>stern(x+u,y,l),[[.512,-.035,.035],[.665,-.035,.035]],[.80,.028,.02],LIGHT,.013,{n:hi?10:4,across:3,r0:.015,r1:.015});});
 if(hi){disc(stern,0,.583,.018,[[.065,.049,.001,...chrome],[.049,.009,.004,[.31,.33,.36],LENS],[.009,.0005,.009,...chrome]]);
  twin(()=>{rod([[.49,.845,4.30],[.49,1.125,4.41]],.044,...black,8);rod([[.49,1.125,4.41],[.49,1.16,4.51]],.023,...black,6);});}
 g.wing({x0:-.91,x1:.91,z:dz(4.45),y:1.16,chord:.32,aoa:.085,th:.11,camber:.022,te:.05,zf:x=>.023*Math.abs(x/.91),steps:hero?18:hi?8:3,c:ink,m:gloss});
 if(hi)twin(()=>g.box(.91,1.17,dz(4.48),.019,.093,.36,ink,satin));
 if(close)twin(()=>{rod([[.57,.49,1.94],[.56,1.10,2.42],[.56,1.17,2.58],[.56,.54,3.38]],.022,[.032,.13,.56],gloss,7);});
 if(!far)under([.52,.68],4.50);
}});
export const pack={...body,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const back=r=>r[12]>.84&&r[1]>.52?[.014,[.048,.053,.058],kit.C(.50,.04,.20)]:null;
 // The physical front cap contains bonnet, upper headlights and fenders,
 // but the low splitter, supports, wheels and chassis do not move with it.
 api.carve(ctx,[{pick:(c,t)=>t<parts.cabin,cut:[[0,0,1,1.51],[0,-1,0,-.349]],hinge:[23,0,0,0],back},
 {pick:(c,t)=>t>=parts.features&&c[2]<1.53&&c[1]>.35,cut:[[0,0,1,1.51],[0,-1,0,-.349]],hinge:[23,0,0,0]}],kit);
 motor(kit,api,ctx,{D:.82,end:1.48,kind:'v',cover:'#c9cdd0',len:.75,rad:.24});
}})};
