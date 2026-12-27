// HNY48 Cey Adams 70's Van: independent physical tooling with a closed cargo
// shell, forward sloping windshield, rear ladder of paint panels, gray chassis,
// roof ridges, and actual pink-ringed silver five-slot wheels. No fake opens.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,smooth,unit,bump} from './road100-trim.js?v=1';
import {parts26} from './road26f.js?v=3';
import {lin} from './mesh.js?v=5';
const key='designer-hny48',L=5.17,F=.88,WB=3.36,Z=F+WB;
const shape=fit({...shell,front:F,length:L,sill:.185,ownDoors:true,clearance:.030,arches:[[.410,.020,0,1],[.477,.018,0,1]],shoulder:[.090,.105],fairing:.092,crisp:.012,
 body:[[0,1.020,1.060,.960],[.045,1.075,1.092,.985],[.16,1.135,1.163,1.012],[.42,1.232,1.270,1.028],[.70,1.390,1.408,1.036],[.88,1.441,1.457,1.037],[1.10,1.463,1.476,1.034],[1.45,1.478,1.485,1.032],[2.10,1.483,1.495,1.031],[2.75,1.490,1.495,1.031],[3.40,1.490,1.495,1.035],[4.24,1.490,1.492,1.042],[4.58,1.475,1.480,1.031],[4.88,1.442,1.462,1.00],[5.07,1.410,1.429,.974],[5.17,1.395,1.423,.956]],
 nose:[[.22,.016],[.32,0],[.45,.006],[.67,.018],[.90,.020],[1.02,.060]],tail:[[.22,.038],[.33,.012],[.50,.007],[.85,.011],[1.05,.018],[1.40,.023]],sweep:[.044,.055],
 roof:[[.63,1.35],[.79,1.505],[1.03,1.795],[1.23,2.02],[1.40,2.145],[1.64,2.175],[2.40,2.18],[3.42,2.183],[4.37,2.17],[4.69,2.12],[4.83,2.03],[4.98,1.78],[5.08,1.47]],
 cabin:{a:.63,b:1.42,c:4.69,d:5.08,base:.996,roof:.91,door:2.03,quarter:2.07,drop:.055,flat:true,closed:true,crown:.03,round:.04,blend:.09,margin:[.942,.92],trim:.014,header:.02,frit:1.08},
 seat:1.78,trimming:['#302c2b','#211c1c'],columns:12,
 bonnet(d,x,{yc,yh,f}){return yc+(yh-yc)*smooth(f)+.008*bump(x-.73,.14);},
 sideWidth(d,y,{w,t,top,axles}){return w-.025*unit((y-1.20)/.30)**2-.045*smooth((.46-y)/.22)+.019*bump(d-Z,.52)+.016*bump(d-F,.40)+lipOver(axles,d,y,top,.017)-.007*t;},hem:(d,o)=>Math.max(o,.198),floor:()=>.205,eye:.05},[.385,.444])(WB);
const rim={...five,count:5,width:.047,lip:.03,dish:.021,holes:[.132,.028,2.1],tone:'#c3c5c2',cap:'#b4b6b4',polished:true,bright:true};
export const pack=tailor(key,{shape,wheel:{...rim,front:{...rim,holes:[.115,.024,2.1]}},parts:t=>{
 const {ctx,g,G,dz,hero,close,hi,far,prow,stern,side,screen,rail,pane,twin,grid,range,line,rod,box,drum,disc,blob,mouth,crate,beam,lights,joint,trim,paint,PAINT,ink,clear,LENS,LIGHT,chrome,gloss,satin}=t;
 const black=[lin('#232326'),t.C(.52,.22,.25)],bumper=[lin('#666469'),t.C(.43,.49,.30)];
 // Large dark square grille and rectangular headlamp borders, shallow front
 // amber bumper reflectors and gray lower chassis. All shape and colour built.
 mouth(prow,[[-.02,.448,.978],[.58,.448,.978],[.84,.465,.962],[.88,.49,.94]],.008,black,.008);
 if(hi)crate(prow,.58,.47,.943,6,7,{l:.013,w:.006,c:[[.16,.16,.175],satin]});
 twin(()=>{
  blob(prow,[[.64,.57,.884],[.685,.551,.897],[.804,.562,.876]],ink,satin,.009,{n:hi?10:4,across:3,r0:.016,r1:.017,rim:hi?[.010,...bumper,.018]:null});
  disc(prow,.73,.714,.028,[[.088,.068,.001,...bumper],[.068,.026,.006,clear,LENS],[.026,.0005,.012,clear,LENS]]);
  blob(prow,[[.65,.258,.36],[.79,.259,.36]],t.kit.amber,LENS,.02,{n:hi?7:3,r0:.014,r1:.014});
  if(hi)blob(side,[[.10,1.03,1.10],[.245,1.023,1.10]],t.kit.amber,LENS,.012,{n:7,r0:.015,r1:.015});
  if(hi)blob(side,[[4.75,.94,1.013],[4.91,.94,1.013]],[.75,.028,.035],LIGHT,.012,{n:7,r0:.018,r1:.018});
 });
 beam(prow,.94,[[.20,.010],[.228,.055],[.33,.054],[.40,.016]],u=>[.023*smooth((u-.70)/.24),0,1],bumper);
 beam(stern,.95,[[.20,.014],[.245,.052],[.37,.051],[.415,.008]],u=>[.023*smooth((u-.70)/.25),0,1],bumper);
 // Close the narrow waist seam between the generic shoulder and the
 // continuous cargo panel with paint, so the mural crosses it unbroken.
 twin(()=>grid(g,range(hero?24:hi?14:7,u=>{const d=mix(2.07,5.035,u),y=t.bonnet(d,.996)[1]-.023,a=pane(d,y),b=side(d,y-.028,.006),c=pane(d,y+.032);return [b,[Math.max(a[0],b[0])+.003,y,a[2]],c];}),paint,PAINT,true));
 // Front door seam and low metal running board; no fictional rear side glass.
 joint(side,[[.77,1.32],[.82,.73],[1.29,.52],[1.95,.52],[2.04,1.43]],.004,t.tint(paint,.70));
 trim([[1.26,.22],[1.66,.195],[3.52,.195],[3.69,.235]],.045,bumper,.020);
 // Recessed closed rear doors, black handle and the two tiny rear light blocks.
 if(hi){line(stern,[[0,.44],[0,1.37]],.005,t.tint(paint,.63),t.seal,.006);line(stern,[[-.82,.57],[.82,.57]],.004,t.tint(paint,.62),t.seal,.005);}
 twin(()=>{blob(stern,[[.73,.51,.65],[.84,.51,.647]],[.75,.025,.035],LIGHT,.015,{n:6,r0:.014,r1:.015});if(hi)blob(stern,[[.18,.62,.658],[.32,.62,.658]],ink,satin,.012,{n:6,r0:.007,r1:.007});});
 // Raised original molded roof ribs and small white vent atop the cargo roof.
 if(hi){for(let j=-3;j<=3;j++){const x=.19*j;rod([[x,2.159,1.62],[x,2.184,2.10],[x,2.181,4.32]],.014,paint,PAINT,close?8:5);}
  g.loft([[2.68,.14,2.16,2.190],[2.76,.44,2.17,2.238],[3.02,.48,2.17,2.239],[3.10,.16,2.17,2.194]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.5})),{seg:hero?16:hi?8:4,sub:close?2:1,c:paint,m:PAINT});
  const {hoop}=parts26(t.kit);for(const [k,r] of [[0,G.rF],[1,G.rR]]){const rr=r-.041;hoop(ctx,k,[[rr,.004],[rr-.008,.007],[rr-.024,.007],[rr-.030,.004]],lin('#ff4b99'),t.C(.43,.03,.22));}}
 if(!far) t.under([],5.00);
 }});
