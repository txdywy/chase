// Original 1970 HK Fire Chief Cruiser 6469. Identical physical Plymouth
// Fury tooling to 1969 Police Cruiser, but distinct original HK blue dome,
// white molded interior, red Spectraflame and pale CHIEF / FIRE DEPT decals.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {fit} from './road100-sport.js?v=2';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {parts26} from './road26f.js?v=4';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
const P='vintage-6469-hk-red';
const cream='#e4d6bd',cast=lin('#b9bab3'),silver=lin('#c7c8c1'),dark=lin('#212220'),red=lin('#af2529'),orange=lin('#c44c20'),ink=lin('#181918'),policeBlack=lin('#202322');
const redline=[.72,.016,.020],w={...five,count:5,width:.031,twist:0,holes:undefined,lip:.022,dish:.022,polished:true,bright:false,hub:true,taper:[1.15,.91,1.02,1.2],cap:'#c8c7c3',tone:'#b8b8b2',caliper:null};
const PF=.995,PWB=3.02,PL=5.30,PZ=PF+PWB;
const policeShape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:PF,length:PL,sill:.255,well:.61,shoulder:[.085,.052],fairing:.085,crisp:.011,clearance:.026,arches:[[.370,.012,0,1],[.370,.012,0,1]],sidewall:[.003,.003],eye:.11,
 body:[[0,.72,.73,.90],[.06,.746,.75,.95],[.18,.78,.78,.971],[.42,.805,.807,.986],[.77,.832,.837,.995],[1.05,.851,.849,1.0],[1.48,.862,.858,1.0],[1.92,.866,.861,.995],[2.42,.867,.861,.991],[2.90,.869,.863,.989],[3.34,.874,.869,.990],[3.79,.883,.879,.992],[4.18,.887,.884,.989],[4.62,.876,.878,.975],[4.98,.851,.863,.951],[5.19,.825,.843,.935],[5.30,.797,.818,.908]],
 nose:[[.25,.13],[.36,.062],[.47,.026],[.61,.008],[.74,.018]],tail:[[.26,.12],[.39,.045],[.53,.019],[.68,.006],[.80,.018]],sweep:[.045,.055],
 roof:[[1.65,.92],[1.80,1.09],[1.93,1.23],[2.08,1.36],[2.28,1.40],[2.63,1.40],[3.07,1.399],[3.37,1.395],[3.54,1.34],[3.71,1.23],[3.86,1.07],[4.03,.89]],pull:.065,
 cabin:{a:1.65,b:2.10,c:3.47,d:4.04,base:.800,roof:.695,door:2.87,quarter:3.33,crown:.018,round:.035,blend:.19,margin:[.96,.88],trim:.013,periodSeat:true,low:.045,glassTint:'#a5b8c7'},seat:2.57,trimming:[cream,'#b9a98b',true],
 lid:{start:.10,end:1.60,half:d=>.77-.10*smooth((1.48-d)/.45),c:'#17191a',m:[.28,.05,.70]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.009*bump(d-.95,.70)*bump(x,.45);},
 sideWidth(d,y,{w,t,top,axles}){return w-.019*t*t-.022*bump(y-.42,.21)+lipOver(axles,d,y,top,.008);},hem:(d,o)=>Math.max(.255,o),floor:()=>.255
},[.345,.345])(PWB);
const bumper=(t,front,w,y,h=.085)=>{
 const f=front?t.prow:t.stern;
 t.beam(f,w,[[y-h*.5,.001],[y-h*.42,.052],[y+h*.27,.055],[y+h*.50,.004]],u=>[.013*smooth((u-w*.75)/.22),0,1],[cast,t.kit.METAL]);
};
const rings=t=>{const {hoop}=parts26(t.kit);for(let k=0;k<2;k++){let r=k?t.G.rR:t.G.rF;if(t.hi)hoop(t.ctx,k,[[r-.025,.001],[r-.027,.004],[r-.043,.004],[r-.045,.001]],redline,t.kit.enamel,t.pick(30,20,12,8));else{const G=t.G,x=(k?G.trackR:G.trackF)/2,z=k?G.zr:G.zf,h=(k?G.wR:G.wF)/2,flag=k?1:2;t.twin(()=>t.g.lathe([x,r,z],[[r-.025,h+.006],[r-.045,h+.006]],{segs:t.far?10:15,c:redline,m:t.kit.enamel,e:[x,r,z,flag]}));}}};
function frontLamp(t,x,y,r){
 t.twin(()=>t.disc(t.prow,x,y,.012,[[r*1.15,r*.95,.004,cast,t.kit.METAL],[r*.95,.001,.015,silver,t.LENS]],.94));
}
function engrave(t,hood,half,backDoor){
 const {hi,twin,line,side,bonnet,paint,PAINT}=t;
 if(!hi)return;
 twin(()=>{
  line(bonnet,[[.10,.06],[.10,half*.83],[.26,half],[hood,half*.94],[hood,0]],.0045,t.tint(paint,.35),t.seal,.010,true);
  line(side,[[hood+.19,.82],[hood+.23,.42],[hood+.35,.31],[backDoor,.31],[backDoor+.04,.83]],.006,t.tint(paint,.32),t.satin,.012,true);
  line(side,[[backDoor-.20,.78],[backDoor-.08,.78]],.014,cast,t.kit.METAL,.018);
 });
}
const firePack=tailor(P,{shape:{...policeShape,trimming:[cream,'#d3c9ac',true],cabin:{...policeShape.cabin,glassTint:'#98adb2'},lid:undefined},wheel:{...w,bright:true,dish:.026,taper:[.62,.95,1.45,2.05]},parts:t=>{
 const{g,G,hi,hero,twin,prow,stern,side,bonnet,line,blob,range,dz,paint,PAINT,drum,box}=t,M=t.kit.METAL;
 blob(prow,[[-.87,.48,.70],[0,.47,.705],[.87,.48,.70]],cast,M,.012,{n:t.pick(22,14,8,4),r0:.018,r1:.018,across:4});
 blob(prow,[[-.53,.51,.655],[0,.51,.655],[.53,.51,.655]],dark,t.satin,.024,{n:t.pick(18,12,8,4),r0:.008,r1:.009,across:4});
 for(const x of [.62,.78])frontLamp(t,x,.61,.063);
 bumper(t,true,.91,.42,.105);bumper(t,false,.90,.42,.11);
 twin(()=>blob(stern,[[.56,.62,.72],[.82,.62,.72],[.89,.62,.70]],red,t.LIGHT,.014,{n:t.pick(16,12,8,4),r0:.006,r1:.006,across:4}));
 // 1970 Fire Chief original transparent blue dome.
 // It is molded to the roof and is not an automated flashing light.
 const x=0,d=2.80,y=1.411;
 drum([x,y,d],'y',[[.115,-.010],[.126,0],[.126,.027],[.088,.031]],cast,M,t.pick(24,16,10,6));
 drum([x,y+.03,d],'y',[[.076,0],[.077,.043],[.069,.092],[.049,.113],[.001,.123]],lin('#0b56cf'),[K.GLASS,.12,.91,.82],t.pick(24,16,10,6));
 if(hi){box(0,y+.04,d,.049,.058,.05,cast,M);for(const s of[-1,1])box(s*.135,y+.007,d+.15,.076,.035,.104,paint,PAINT);}
 // Original red casting's B pillar is painted metal, not the donor's
 // black window mullion. Keep the surrounding glass seals independent.
 for(let k=0;k<g.v.length;k+=STRIDE){const v=g.v,dd=v[k+2]-G.z0,y=v[k+1],x=Math.abs(v[k]);
  if(v[k+16]===0&&v[k+9]===K.COLOR&&x>.67&&dd>2.831&&dd<2.909&&y>.956&&y<1.361&&v[k+6]>.004&&v[k+6]<.020&&v[k+7]<.020&&v[k+8]<.023){
   for(let j=0;j<3;j++)v[k+6+j]=paint[j];for(let j=0;j<4;j++)v[k+9+j]=PAINT[j];
  }
 }
 // Genuine pale factory lettering and small shield on red body panels.
 const {letters}=clubTools(t.kit),badge=lin('#d6c8b3'),mat=t.C(.60,.02,.20);
 for(const sign of [-1,1]){
   const at=(u,v,l)=>{const p=side(2.30-sign*u,v,l);return [sign*p[0],p[1],p[2]];};
   letters(g,at,'CHIEF',0,.60,.99,.245,badge,mat,{lift:.011,pen:.19,flip:sign<0});
   const atBadge=(u,v,l)=>{const p=side(3.43-sign*u,.61+v,l);return [sign*p[0],p[1],p[2]];};
   const pts=[[-.142,.12],[.142,.12],[.11,-.025],[0,-.145],[-.11,-.025]],n=[sign,0,0];for(let q=0;q<pts.length;q++){const a=pts[q],b=pts[(q+1)%pts.length],p0=g.add(atBadge(0,0,.011),n,badge,mat),p1=g.add(atBadge(...a,.011),n,badge,mat),p2=g.add(atBadge(...b,.011),n,badge,mat);if(sign>0)g.tri(p0,p2,p1);else g.tri(p0,p1,p2);} 
   letters(g,(u,v,l)=>atBadge(u,v,l),'FD',0,0,.115,.065,lin('#a92228'),mat,{lift:.019,pen:.16,flip:sign<0});
 }
 // The original solid red rear deck has a pale factory "FIRE DEPT."
 // mark, not the black 1969 Police Cruiser repaint.
 const deck=(u,v,l)=>bonnet(4.57+v,u,l);
 letters(g,deck,'FIRE DEPT.',0,0,1.18,.12,badge,mat,{lift:.013,pen:.15});
 if(hi)twin(()=>{for(const dd of [1.82,2.88,3.66])line(side,[[dd,.83],[dd,.36]],.005,t.tint(paint,.37),t.seal,.011,true);line(side,[[2.62,.78],[2.75,.78]],.012,cast,M,.014);line(side,[[3.42,.78],[3.54,.78]],.012,cast,M,.014);});
 rings(t);
}});

export const pack={shapes:firePack.shapes,wheels:firePack.wheels,features:firePack.features,openers:()=>({})};
