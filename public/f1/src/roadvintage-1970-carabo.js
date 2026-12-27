// 6420 US original 1970 Alfa Romeo Carabo: independent wedge sections,
// fluorescent orange prow stripe, black bonnet louvers and glossy black base.
// Clear glazing and both genuine forward scissor doors move only in hero LOD.
// Source physical photos noted in 6420 catalog. No modern RLC components.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';import{fit}from'./road100-sport.js?v=1';
import{five,mix,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=3';
import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
const key='vintage-6420-us-lightgreen',L=4.17,F=.86,WB=2.35,Z=F+WB;
const black=lin('#151718'),louver=lin('#252827'),orange=lin('#ff8d22'),red=[.72,.016,.020];
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.20,clearance:.037,columns:20,fairing:.056,crisp:.016,shoulder:[.050,.038],sidewall:[.007,.007],arches:[[.330,.012,0,1],[.330,.012,0,1]],eye:.22,well:d=>.48+.13*smooth((.44-Math.abs(d-F))/.10),
 body:[[0,.345,.354,.798],[.04,.371,.381,.842],[.23,.423,.438,.866],[.42,.487,.538,.888],[.64,.552,.663,.912],[.86,.600,.734,.925],[1.08,.652,.757,.923],[1.32,.693,.746,.916],[1.52,.733,.754,.908],[1.78,.760,.771,.903],[2.07,.794,.794,.901],[2.32,.814,.810,.900],[2.55,.830,.821,.906],[2.78,.845,.840,.917],[3.00,.853,.859,.924],[3.21,.855,.858,.929],[3.43,.843,.854,.929],[3.67,.831,.840,.920],[3.91,.816,.817,.908],[4.17,.792,.795,.889]],
 roof:[[1.19,.682],[1.42,.818],[1.61,.907],[1.80,.979],[2.00,1.028],[2.17,1.046],[2.34,1.035],[2.53,1.007],[2.72,.973],[2.92,.922],[3.05,.860]],pull:.09,
 cabin:{a:1.18,b:2.03,c:2.42,d:3.06,base:.69,roof:.53,door:2.41,quarter:2.82,crown:.018,round:.065,blend:.15,margin:[.947,.78],trim:.013,pillarless:true,frit:.70},seat:2.25,trimming:['#272927','#242625',true],
 nose:[[.201,.064],[.238,.047],[.280,.022],[.32,.009],[.35,.006]],tail:[[.20,.115],[.31,.045],[.43,.018],[.57,.009],[.72,.014],[.795,.025]],sweep:[.040,.045],
 bonnet(d,x,{yc,yh,f}){const molded=.007*([.38,.525,.67,.815].reduce((z,q)=>z+bump(d-q,.025),0))*smooth((.70-x)/.12),y=mix(yc,yh,f*f)+molded,r=.321,a=r+.024,h=r+Math.sqrt(Math.max(0,a*a-(d-F)**2))+.022,mask=smooth((x-.45)/.14)*smooth((1.02-x)/.10)*smooth((a+.07-Math.abs(d-F))/.07);return y+Math.max(0,h-y)*mask;},
 sideWidth(d,y,{w,t,top,axles}){return w-.018*t*t-.015*smooth((.45-y)/.22)+lipOver(axles,d,y,top,.013);},
 hem:(d,o)=>Math.max(o,.207+.040*bump(d,.28)+.035*bump(d-L,.31)),floor:()=>.210},[.316,.316])(WB);
const cap={...five,count:5,width:.032,lip:.022,dish:.024,twist:0,bright:true,polished:true,hub:true,taper:[1.16,.94,.96,1.22],tone:'#d2d4d1',cap:'#dcddda'};
const b=tailor(key,{shape,wheel:cap,parts:t=>{
 const{g,G,S,twin,bonnet,side,prow,stern,grid,range,pick,hi,close,hero,paint,PAINT,kit,C,box,rod,line,blob,dz}=t;
 const gloss=C(.20,.04,.86),flat=C(.63,.035,.10),stripe=C(.41,.03,.18);
 // Black enamel lower base casting forms the entire lower rocker skirt.
 for(const [a,b] of [[.05,F-G.rF-.045],[F+G.rF+.045,Z-G.rR-.045],[Z+G.rR+.045,L-.05]])twin(()=>grid(g,range(pick(18,12,6,3),u=>{let d=mix(a,b,u);const h=shape.floor(d)+.025;
  const crest=Math.min(.404,.28+.14*smooth(d/.8)+.005*smooth((d-Z)/.6));return range(pick(6,4,3,2),v=>side(d,mix(h,crest,v),.002));}),black,gloss,true));
 box(0,.231,2.1,1.48,.042,3.65,black,gloss);
 for(const [d,r] of [[F,G.rF],[Z,G.rR]])rod([[-.58,r,d],[.58,r,d]],.022,lin("#b6b7b4"),kit.METAL,pick(12,8,6,4));
 // The nose stripe follows the actual painted bonnet, not a billboard.
 twin(()=>grid(g,range(pick(18,13,8,5),u=>{const d=mix(.034,.204,u);return range(pick(18,12,7,5),v=>bonnet(d,mix(0,.794,v),.004));}),orange,stripe,true));
 // Closed stamped headlamp doors: body colour and molded longitudinal relief.
 // All shallow relief is now part of the continuous bonnet surface.
 // Broad fixed black rear engine louvers: each rib has a separate sloped face
 // and closed sides, ends follow the tapered body surface.
 if(!t.far){
  const left=d=>mix(.717,.800,smooth((d-2.96)/.83)),d0=2.97,d1=4.02;
  twin(()=>grid(g,range(pick(28,17,8,4),u=>{const d=mix(d0,d1,u);return range(pick(18,12,6,3),v=>bonnet(d,v*left(d),.008));}),louver,flat,true));
  for(let j=0;j<(close?10:6);j++){const d=mix(3.00,3.98,j/(close?9:5));twin(()=>grid(g,range(pick(18,12,7,4),u=>{const x=u*left(d)*.97;return [[-.022,.009],[-.010,.023],[.011,.020],[.025,.009]].map(([dd,h])=>bonnet(d+dd,x,h));}),louver,flat,true));}
 }
 // Black enamel tail/base with cast horizontal ridges, not modern red LEDs.
 blob(stern,[[-.80,.24,.48],[0,.25,.485],[.80,.24,.48]],black,gloss,.008,{n:pick(18,12,6,4),r0:.008,r1:.010,across:3});
 if(hi)twin(()=>{line(side,[[1.50,.719],[1.45,.510],[1.52,.411],[2.44,.416],[2.60,.740]],.005,t.tint(paint,.40),flat,.006);});
 const{hoop}=parts26(kit);for(let k=0;k<2;k++){const R=k?G.rR:G.rF;hoop(hi?t.ctx:{...t.ctx,hi:true},k,hi?[[R-.024,.001],[R-.026,.005],[R-.039,.005],[R-.041,.001]]:[[R-.026,.003],[R-.039,.003]],red,kit.enamel,hi?undefined:10);}
 // Original US translucent clear plastic. Trigger the exact-edition glass
 // shader only for this physical release; old glazing remains unchanged.
 for(let j=0;j<g.v.length;j+=STRIDE)if(g.v[j+9]===K.GLASS){const c=lin('#bfc6bf');for(let k=0;k<3;k++)g.v[j+6+k]=c[k];g.v[j+11]=.95;}
}});
export const pack={...b,openers:(kit,api)=>({[key]:(ctx,parts)=>api.doors(ctx,parts,{seam:[[1.50,.731],[1.46,.59],[1.43,.468],[1.50,.405],[2.39,.405],[2.47,.454],[2.56,.64],[2.64,.806]],post:1.51,hinge:[7,0,.565,1.49],wide:[.420,.766],rear:2.64,shelf:.25,tub:{w:.63,y0:.234,d0:1.25,d1:2.75,cushion:.147,ty:.09,tunnel:.08,rug:[.018,.019,.019]}})})};
