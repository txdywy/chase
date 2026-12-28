// HGW13 Elite 64 modified 1969 Mustang. Blue widened GT casting; the whole
// upper nose lifts off the toy, leaving the low splitter and wheel assemblies.
import {SHAPES13B} from './road13b.js?v=2';
import {tailor,lipOver} from './road100-tailor.js?v=1';
import {fit,motor,wipers} from './road100-sport.js?v=1';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
const key='elite-hgw13',L=4.705,F=.985,WB=2.743,Z=F+WB,base=SHAPES13B.mustang69;
const shape=fit({...base,length:L,front:F,sill:.132,arches:[[.353,.015,0,1],[.371,.015,0,1]],ownDoors:true,cabin:{...base.cabin,quarter:2.98,chrome:true,paint:null,cap:null,trim:.015},trimming:['#363a42','#25272e'],
 body:base.body.map(([d,yc,yh,w])=>[d,yc-.024+.067*smooth((d-4.36)/.35),yh-.026+.058*smooth((d-4.36)/.35),w+.056+.022*bump(d-F,.5)+.040*bump(d-Z,.45)]),
 roof:base.roof.map(([d,h])=>[d,h]),bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*f*f+.081*bump(d-1.04,.45)*(1-smooth((x-.235)/.068));},
 sideWidth(d,y,{w,t,top,axles}){// Recess runs up the diagonal rear edge of the door into the scoop.
  const pocket=smooth((d-1.46)/.15)*smooth((2.51+.73*y-d)/.12)*smooth((y-.238)/.075)*smooth((.71-y)/.065);
  const haunch=smooth((d-2.60-.54*(y-.32))/.12)*smooth((3.66-d)/.41)*bump(y-.61,.22);
  return w-.065*pocket+.044*haunch-.025*unit((y-.72)/.23)**2-.036*smooth((.51-y)/.28)+.032*bump(d-Z,.47)+.020*bump(d-F,.48)+.018*smooth((d-1.30)/.24)*(1-smooth((d-3.16)/.16))*smooth((.27-y)/.08)+lipOver(axles,d,y,top,.024)-.005*t;},
 hem:(d,o)=>Math.max(o,.135),floor:()=>.145},[.322,.344])(WB);
const wheel={...five,count:5,width:.042,lip:.034,dish:.045,tone:'#5a5d65',cap:'#c8ccd0',caliper:'#32343a',taper:[1,.87,.87,1.13]};
const body=tailor(key,{shape,wheel,parts:t=>{
 const {g,dz,hi,far,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,eye,crate,trim,lights,joint,handle,wing,under,rod,drum,box,blob,disc,paint,PAINT,ink,clear,LENS,LIGHT,chrome,steel,METAL,grille,satin,gloss,silver,black:tblack}=t,black=[ink,satin],white=[paint,PAINT];
 // Replace the legacy stock nose with a long black recessed grille and two lamps.
 mouth(prow,[[-.022,.474,.670],[.38,.474,.671],[.61,.478,.655],[.68,.512,.632]],.005,black,.008);
 if(hi)crate(prow,.61,.480,.652,4,11,{l:.014,w:.003,c:[[.065,.071,.080],satin]});
 eye(.757,.574,.066,.013);
 if(hi)twin(()=>{
  disc(prow,.495,.568,.021,[[.081,.067,.003,[.074,.079,.093],satin],[.067,.001,.001,ink,satin]]);
  for(const y of [.225,.302,.376])
   line(prow,[[.685,y-.019],[.773,y],[.865,y+.004]],.029,paint,PAINT,.027);
 });
 twin(()=>{blob(prow,[[.756,.438,.458],[.835,.443,.462],[.869,.448,.460]],[.68,.67,.58],LENS,.004,{n:6,across:2,r0:.009,r1:.009});
  blob(prow,[[.57,.247,.357],[.68,.250,.354],[.84,.260,.335]],ink,satin,.009,{n:hi?10:5,across:3,r0:.015,r1:.015});
 });
 mouth(prow,[[-.02,.148,.337],[.38,.148,.337],[.55,.160,.322]],0,black,.011);
 // Thick blue apron and four silver splitter braces stay attached to the fixed chassis.
 const n=hero?20:hi?10:5;
 twin(()=>grid(g,range(n,u=>{const x=u*.98,d=.03+.14*smooth((x-.60)/.38);return [[x,.113,dz(d-.14)],[x,.122,dz(d-.16)],[x,.147,dz(d-.09)],[x,.151,dz(d+.18)]];}),ink,gloss,true));
 if(hi)twin(()=>{for(const x of [.16,.477]){
   rod([[x,.134,-.101],[x-.008,.323,.007]],.025,...chrome,close?8:6);
   for(const y of [.151,.311]){const d=-.101+(y-.134)*.57;rod([[x,y-.019,d-.011],[x,y+.019,d+.011]],.036,...silver,6);}
  }
  rod([[.83,.159,.12],[.94,.214,.27],[.96,.281,.44]],.024,paint,PAINT,6);});
 // Body-coloured wide skirt, sculpted lower side recess, fastback rear.
 joint(side,[[1.66,.833],[1.68,.38],[1.73,.287],[2.57,.287],[2.83,.554],[2.91,.821]],.005,t.tint(paint,.28));
 trim([[1.38,.175],[1.68,.165],[2.94,.165],[3.24,.18]],.020,white,.016);
 trim([[1.49,.652],[1.55,.292],[1.61,.252],[2.57,.252],[2.79,.466],[3.19,.477]],.015,white,.005);
 twin(()=>{
  blob(side,[[2.79,.696,.746],[2.91,.664,.778],[3.16,.696,.777],[3.23,.755,.773]],t.tint(paint,.25),PAINT,.013,{n:hi?10:6,across:2,r0:.015,r1:.008});
  if(hi){
   line(side,[[2.77,.751],[2.92,.785],[3.20,.781],[3.24,.765]],.021,paint,PAINT,.027);
   blob(side,[[2.856,.181,.243],[2.89,.164,.254],[3.155,.164,.254],[3.19,.184,.236]],ink,satin,.026,{n:10,across:2,r0:.012,r1:.012,rim:[.012,...chrome,.031]});
   line(side,[[2.72,.761],[2.845,.761]],.021,...chrome,.021);
  }
 });
 lights({front:[1.74,2.12],back:[2.72,3.06],belt:.854,w:.014,drop:.031,c:chrome});
 if(close){
  wipers(t,...black);
  // Flush filler in the painted fastback sail panel.
  twin(()=>{
   for(const [outer,inner,c,m] of [[.063,.048,...chrome],[.048,.001,...black]])
    grid(g,range(12,u=>[outer,inner].map(r=>{
     const a=u*2*Math.PI,p=t.pane(3.13+r*Math.cos(a),1.063+r*Math.sin(a));
     return [p[0]+.012,p[1],p[2]];
    })),c,m);
  });
 }
 mouth(stern,[[-.017,.449,.714],[.49,.449,.715],[.717,.466,.679]],.004,black,.009);
 twin(()=>{for(const x of [.398,.503,.608])blob((y,u,l)=>stern(x+u,y,l),[[.512,-.035,.035],[.665,-.035,.035]],[.80,.028,.02],LIGHT,.013,{n:hi?8:4,across:2,r0:.015,r1:.015});});
 if(hi){disc(stern,0,.583,.018,[[.083,.058,.001,...chrome],[.058,.009,.004,[.31,.33,.36],LENS],[.009,.0005,.009,...chrome]]);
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
