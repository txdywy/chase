// Original HK Bugeye 6178: magenta shell, two separate blue oval cockpits,
// zinc lower casting, real rear-hinged ribbed engine lid and cap redlines.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {fit} from './road100-sport.js?v=2';
import {five,mix,unit,smooth,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=4';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {facing} from './road21forms.js?v=1';
const key='vintage-6178-hk-magenta',L=4.12,A=.97,WB=2.41,Z=A+WB,C0=1.40,C1=2.93,H0=2.95,H1=3.99,W=.65;
const plateau=(v,a,b,e)=>smooth((v-a)/e)*(1-smooth((v-b)/e));
const shape=fit({...shell,length:L,front:A,eliteCompactLOD:true,ownDoors:true,sill:.29,clearance:.024,fairing:.06,crisp:.01,shoulder:[.055,.065],sidewall:[.003,.004],eye:.22,arches:[[.285,.012,0,1],[.355,.018,0,1]],well:d=>.46+.12*bump(d-A,.46)+.16*bump(d-Z,.48),
body:[[0,.61,.68,.71],[.10,.67,.71,.74],[.24,.73,.73,.80],[.43,.775,.744,.91],[.63,.811,.761,.941],[.97,.83,.773,.976],[1.20,.835,.79,.952],[1.40,.827,.805,.87],[1.58,.821,.822,.85],[1.85,.819,.846,.848],[2.15,.823,.87,.880],[2.43,.825,.91,.923],[2.71,.851,.963,.971],[2.95,.876,1.065,1.043],[3.20,.901,1.102,1.067],[3.38,.908,1.112,1.079],[3.60,.896,1.115,1.062],[3.86,.856,1.087,1.019],[4.02,.825,1.052,.982],[L,.801,.998,.941]].map(([d,w,h,c])=>[d,h,c,w]),
nose:[[.25,.095],[.37,.052],[.50,.018],[.62,.006],[.69,.02]],tail:[[.35,.09],[.44,.05],[.59,.018],[.73,.004],[.82,.014]],sweep:[.044,.055],
cabin:{a:C0,b:1.65,c:2.65,d:C1,base:.61,roof:.52,door:2.25,quarter:2.64,open:{opaqueCowl:true},solo:true},seat:2.16,trimming:['#202624','#171b19',true],
frontLid:{start:.23,end:.45,half:d=>.14+.095*Math.sin(Math.PI*unit((d-.23)/.22))**.35,open:.69,c:'#262826',m:[.55,.03,.22]},
lid:{start:C0,end:H1,half:()=>W,open:.43,c:'#262826',m:[.55,.03,.22]},
bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f**2.5)-.026*plateau(d,.36,1.30,.13)*plateau(Math.abs(x),.15,.49,.07)+.027*plateau(d,.44,1.17,.14)*plateau(Math.abs(x),.50,.74,.08)+.018*bump(d-Z,.48)*bump(Math.abs(x)-.76,.17)+.037*(1-smooth((Math.abs(x)-.10)/.07))*plateau(d,.38,2.67,.19)+.026*bump(d-.47,.045)*bump(x-.15,.10);},sideWidth(d,y,{w,t,top,axles}){return w-.013-.038*t*t-.023*bump(d-2.12,.62)*bump(y-.49,.17)+lipOver(axles,d,y,top,.021);},hem:(d,o)=>Math.max(o,.29+.05*bump(d,.35)+.035*bump(d-L,.28)),floor:()=>.29},[.285,.355])(WB);
const wheel={...five,count:5,width:.039,lip:.026,dish:.028,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
const dark=lin('#242925'),cast=lin('#bec3b8'),glass=lin('#568fae'),shade=lin('#1a231e');
export const pack=tailor(key,{shape,wheel,parts:t=>{
const{ctx,g,G,dz,hero,hi,close,pick,grid,range,bonnet,side,stern,prow,twin,rod,box,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.52,.03,.25),glz=[K.GLASS,.10,.95,.83],face=facing(g,grid);
const Kp=(n,a,b)=>range(n,u=>mix(a,b,u)),p=(x,y,d)=>[x,y,dz(d)],surf=(x,d,l=0)=>{let q=bonnet(d,Math.abs(x));return[Math.sign(x||1)*q[0],q[1]+l,q[2]];};
const pc=.332,da=1.48,db=2.87,pw=d=>.275*Math.pow(Math.max(0,Math.sin(Math.PI*unit((d-da)/(db-da)))),.62);
twin(()=>{
 // Original shallow recessed front slot. The actual die-cast aperture is
 // a dark zinc insert, not a deep open engine bay or a headlamp.
 const inlet=lin('#565a54');
 face(Kp(pick(16,12,7,4),.245,.435).map(d=>{const w=shape.frontLid.half(d)-.028;return Kp(pick(8,5,3,2),0,w).map(x=>p(x,.695,d));}),inlet,M,[0,1,0]);
 // Two real oval cockpit holes, surrounded by matching body shell.
 const ds=[C0,da,...Kp(pick(30,20,12,7),da+.003,db-.003),db,C1,H0];
 face(ds.map(d=>Kp(pick(8,5,3,2),0,Math.max(0,pc-pw(d))).map(x=>surf(x,d,.002))),paint,PAINT,[0,1,0]);
 face(ds.map(d=>Kp(pick(8,5,3,2),pc+pw(d),W).map(x=>surf(x,d,.002))),paint,PAINT,[0,1,0]);
 // capsule-shaped domed translucent window, separated by a solid center spine.
 const at=(d,u)=>{const e=Math.sin(Math.PI*unit((d-da)/(db-da))),w=pw(d),x=pc+u*w,base=bonnet(d,x)[1]+.016;
 return p(x,base+.235*Math.pow(Math.max(0,e),.63)*Math.sqrt(Math.max(0,1-u*u)),d);};
 face(Kp(pick(36,24,14,7),da,db).map(d=>Kp(pick(20,13,7,4),-1,1).map(u=>at(d,u))),glass,glz,[0,1,0]);
 g.tube(range(pick(60,40,24,12),q=>{const a=q*Math.PI*2,d=mix(da,db,(1-Math.cos(a))/2);return at(d,q<=.5?-1:1);}),.012,.010,{sides:hi?6:4,c:paint,m:PAINT});
 // Seats and dash below the clear domes. No contemporary dashboard or mirrors.
 g.loft([[1.79,.29,.47,.58],[1.91,.42,.47,.63],[2.22,.43,.47,.65],[2.39,.34,.49,.70]].map(([d,w,bot,top])=>({x:pc,z:dz(d),w,bot,top,e:3.8})),{seg:pick(18,12,8,5),sub:1,c:dark,m:mat});
 g.loft([[2.27,.34,.60,.81],[2.40,.36,.59,.87],[2.49,.29,.60,.82]].map(([d,w,bot,top])=>({x:pc,z:dz(d),w,bot,top,e:3.9})),{seg:pick(16,10,7,5),sub:1,c:dark,m:mat});
 if(hi)for(let j=0;j<4;j++)box(pc,.652,1.94+j*.075,.31,.013,.043,shade,mat);
 // Body-colored boundary of the engine cover; actual fixed zinc V8.

 for(let j=0;j<(hi?7:3);j++){const d=mix(3.08,3.85,(j+.5)/(hi?7:3));box(.245,.826,d,.28,.032,.05,cast,M);if(hi)rod([[.26,.82,d],[.36,.862,d+.015],[.41,.80,d+.04]],.018,cast,M,pick(10,7,5,4));}
 const start=g.n,r0=H0+.015,r1=H1-.014;
 const rib=(x,d)=>.055*smooth((d-3.10)/.035)*(1-smooth((d-3.68)/.12))*smooth((x-.17)/.035)*(1-smooth((x-.42)/.042));
 const skin=(x,d,l=0)=>surf(x,d,.014+l+rib(x,d)), xs=hi?[0,.10,.16,.17,.19,.205,.25,.34,.42,.44,.462,.50,.59,W-.012]:[0,.17,.24,.42,.462,W-.012],rd=[r0,...Kp(pick(16,10,5,3),3.02,3.08),3.10,3.115,3.135,...Kp(pick(15,9,5,3),3.175,3.65),3.68,3.72,3.76,3.80,r1];
 face(rd.map(d=>xs.map(x=>skin(x,d))),paint,PAINT,[0,1,0]);
 face(Kp(pick(20,14,8,4),r0,r1).map(d=>[skin(W-.012,d),skin(W-.012,d,-.054)]),paint,PAINT,[1,0,0]);
 for(const d of[r0,r1])face(Kp(pick(12,8,5,3),0,W-.012).map(x=>[skin(x,d),skin(x,d,-.045)]),paint,PAINT,[0,0,d===r0?-1:1]);
 // Rear hinge opens the front of the complete lid; existing flag 7
  // turns upward because the moving surface lies ahead of its rear pivot.
 if(hero)for(let j=start;j<g.n;j++){const i=j*STRIDE;g.v[i+13]=0;g.v[i+14]=bonnet(H1,0)[1];g.v[i+15]=dz(H1);g.v[i+16]=7.5;}
 // Cast zinc apron below the magenta body, no false lighting.
 face(Kp(pick(16,10,6,3),0,.66).map(x=>[prow(x,.31,.007),prow(x,.44,.009)]),cast,M,[0,0,-1]);
 face(Kp(pick(16,10,6,3),0,.75).map(x=>[stern(x,.31,.008),stern(x,.50,.010)]),cast,M,[0,0,1]);
 face(Kp(pick(25,16,9,4),1.34,2.96).map(d=>[side(d,.31,.008),side(d,.386,.008)]),cast,M,[1,0,0]);
});
 g.loft([[H0+.08,.50,.51,.72],[H0+.19,.68,.50,.81],[H1-.14,.65,.50,.82],[H1-.06,.48,.52,.76]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:4.2})),{seg:pick(18,12,7,5),sub:1,c:cast,m:M});
 rod([[-pc,.57,1.74],[-pc,.74,1.78]],.019,dark,mat,pick(9,6,5,4));
 if(hi){const start=g.n;g.tube(range(pick(28,20,10,5),u=>p(-pc+.10*Math.cos(u*2*Math.PI),.78+.075*Math.sin(u*2*Math.PI),1.79-.046*Math.sin(u*2*Math.PI))),.010,.010,{sides:hi?6:4,c:shade,m:mat});for(let j=start;j<g.n;j++){const i=j*STRIDE;g.v[i+13]=-pc;g.v[i+14]=.78;g.v[i+15]=dz(1.79);g.v[i+16]=3;}}
box(0,.285,2.10,1.18,.05,3.45,cast,M);
for(const [d,r]of[[A,G.rF],[Z,G.rR]])rod([[-.66,r,d],[.66,r,d]],.030,cast,M,pick(10,7,5,4));
const{hoop}=parts26(t.kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
pack.openers=()=>({[key]:()=>{}});
