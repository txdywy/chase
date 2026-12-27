// JGL49 MoMA Jaguar E-Type Roadster 1963. Exact opalescent dark blue,
// silver wire wheels, open top and forward pivoting integral bonnet.
// Independently modeled from official detailed closed and open photographs.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,clam,motor,hubs,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='designer-jgl49',L=4.42,F=.78,WB=2.438,Z=F+WB,E=1.93;
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.185,clearance:.030,fairing:.095,crisp:.013,shoulder:[.17,.10],well:.54,arches:[[.359,.012,0,1],[.359,.012,0,1]],
 body:[[0,.445,.445,.46],[.06,.494,.491,.52],[.17,.555,.55,.625],[.35,.616,.620,.72],[.58,.655,.675,.789],[.78,.683,.710,.806],[.99,.711,.738,.800],[1.24,.746,.757,.773],[1.52,.776,.758,.753],[1.78,.797,.768,.738],[1.96,.806,.780,.736],[2.21,.807,.782,.727],[2.48,.792,.770,.728],[2.77,.785,.778,.755],[3.00,.778,.791,.792],[3.22,.760,.797,.815],[3.48,.737,.769,.802],[3.72,.701,.725,.751],[4.00,.640,.673,.678],[4.23,.565,.590,.582],[4.36,.515,.525,.493],[4.42,.488,.491,.450]],
 nose:[[.22,.035],[.29,.016],[.36,.004],[.43,.010],[.50,.030]],tail:[[.20,.033],[.28,.012],[.43,.015],[.48,.026]],sweep:[.19,.16],
 cabin:{a:1.90,b:2.19,c:3.06,d:3.12,base:.636,roof:.57,door:2.91,quarter:3.12,open:{foot:[1.93,.637],top:[2.23,.571,1.205],bow:.07,plain:true},chrome:true,crown:.023,round:.063,margin:[.95,.86],low:.22},seat:2.74,trimming:['#d7d3c6','#1d242b',true],columns:15,
 lid:{open:.405,start:2.055,end:3.10,half:d=>mix(.51,.65,smooth((d-2.04)/.25))*mix(.78,1,smooth((3.10-d)/.18)),c:'#161c22',m:[.72,.04,.2]},
 bonnet(d,x,{yc,yh,f}){const front=smooth(d/.26)*(1-smooth((d-1.74)/.2));return yc+(yh-yc)*smooth(f)+.088*front*bump(x,.26)+.012*front*bump(x-.58,.12);},
 sideWidth(d,y,{w,t,top,axles}){return w-.015*t*t-.034*smooth((.38-y)/.19)+.012*bump(d-F,.43)+.020*bump(d-Z,.46)+lipOver(axles,d,y,top,.013);},
 hem:(d,o)=>Math.max(o,.185),floor:()=>.185,eye:.16},[.331,.331])(WB);
const wheel={...five,count:14,width:.0048,lip:.017,dish:.017,tone:'#d1d3d3',cap:'#e1e1de',capRadius:.045,bright:true,polished:true,lace:2,hub:true,eliteRoadCount:10};
const black=lin('#15191e'),ivory=lin('#d7d3c7'),dark=lin('#232630'),chrome=lin('#cacdd2'),wood=lin('#98613a'),red=lin('#a6272f'),white=lin('#e6e7e4');
const base=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,trim,rod,disc,blob,box,drum,paint,PAINT,ink,clear,LENS,LIGHT,gloss,satin,ruby,C}=t,body=[paint,PAINT],darkM=[black,satin],metal=[chrome,C(.19,.82,.50)];
 // Covered oval recessed E-Type headlamps, distinctive central oval
 // intake and separated chrome bumper spars.
 twin(()=>{
  blob(prow,[[.36,.485,.635],[.40,.46,.665],[.50,.475,.662],[.56,.515,.631]],black,satin,.008,{n:close?16:7,r0:.019,r1:.015,rim:hi?[.009,...metal,.014]:null});
  disc(prow,.45,.565,.022,[[.075,.065,.005,...metal],[.065,.0005,.008,clear,LENS]],1.14);
  if(hi)grid(g,range(close?14:7,u=>{const d=mix(.22,.76,u);return range(7,v=>bonnet(d,mix(.44,.57,v),.009));}),lin('#839093'),C(.14,.03,.87),true);
  if(hi)blob(prow,[[.52,.344,.404],[.67,.351,.4]],white,LENS,.015,{n:7,r0:.009,r1:.009});
  disc(stern,.37,.407,.020,[[.061,.051,.008,...metal],[.051,.0005,.012,ruby,LIGHT]],.55);
  if(hi)blob(stern,[[.22,.421,.463],[.41,.416,.455]],ruby,LIGHT,.024,{n:9,r0:.010,r1:.010});
  if(hi){box(.28,.302,-.045,.075,.15,.09,chrome,metal[1]);box(.40,.31,4.44,.055,.14,.095,chrome,metal[1]);}
 });
 mouth(prow,[[-.02,.304,.445],[.16,.304,.445],[.30,.319,.427],[.34,.348,.401]],.008,darkM,.011);
 if(hi)twin(()=>line(prow,[[0,.36],[.28,.36]],.011,chrome,metal[1],.025));
 beam(prow,.61,[[.237,-.003],[.256,.072],[.29,.083],[.315,.015]],u=>[.05*smooth((u-.33)/.28),0,1],metal,.27);
 beam(stern,.53,[[.227,-.003],[.25,.053],[.285,.060],[.304,.015]],u=>[.025*smooth((u-.31)/.22),0,1],metal,.21);
 joint(side,[[1.97,.766],[1.97,.31],[2.04,.25],[2.87,.25],[2.93,.38],[2.92,.764]],.003,t.tint(paint,.56));
 if(hi){twin(()=>{let p=side(2.76,.702,.012);box(p[0]+.008,.702,2.76,.020,.025,.123,chrome,metal[1]);});
 // Real open cockpit, low light grey seats and wooden three-spoke wheel.
 let seatMat=C(.64,.035,.15);
 for(const s of [-1,1]){
  g.loft([[2.40,.28,.482,.55],[2.46,.36,.469,.58],[2.78,.36,.470,.58],[2.84,.31,.474,.56]].map(([d,w,b,top])=>({x:s*.325,z:dz(d),w,bot:b,top,e:5})),{seg:hi?16:8,sub:1,c:ivory,m:seatMat});
  g.loft([[2.75,.29,.50,.83],[2.81,.37,.50,.85],[2.89,.37,.51,.835],[2.96,.31,.52,.77]].map(([d,w,b,top])=>({x:s*.325,z:dz(d),w,bot:b,top,e:5})),{seg:hi?16:8,sub:1,c:ivory,m:seatMat});
  if(close)for(let j=0;j<4;j++){let x=s*.325-.125+j*.078;rod([[x,.59,2.47],[x,.59,2.76]],.006,black,satin,4);rod([[x,.58,2.758],[x,.81,2.758]],.006,black,satin,4);}
 }
 box(0,.55,2.39,.15,.12,.80,black,satin);box(0,.724,2.12,1.15,.085,.20,dark,satin);
 if(close){const cx=-.30,cy=.806,d=2.27,r=.177,start=g.n;rod(range(32,k=>{const a=k*2*Math.PI;return[cx+r*Math.cos(a),cy+r*.82*Math.sin(a),d+r*.44*Math.sin(a)];}),.017,wood,gloss,8);for(let j=0;j<3;j++){let a=j*2*Math.PI/3;rod([[cx,cy,d],[cx+r*.87*Math.cos(a),cy+.82*r*.87*Math.sin(a),d+.44*r*.87*Math.sin(a)]],.010,...metal,6);}box(cx,cy,d,.072,.050,.053,black,satin);for(let i=start;i<g.n;i++){let k=i*STRIDE;g.v[k+13]=cx;g.v[k+14]=cy;g.v[k+15]=dz(d);g.v[k+16]=3;}rod([[0,.62,2.46],[.025,.78,2.40]],.014,...metal,6);box(0,.79,2.4,.052,.042,.047,black,satin);wipers(t,...darkM);}
  box(0,.707,3.065,1.04,.045,.15,black,satin);rod([[-.53,.729,3.01],[.53,.729,3.01]],.012,black,satin,6);
  // Sparkling 'JAGUAR' badge on real tail. Twin center exhausts
  // and exposed opening for number plate.
  const{letters}=clubTools(t.kit);letters(g,(x,y,l)=>bonnet(3.91+y,x,l),'JAGUAR',0,0,.27,.060,chrome,metal[1],{lift:.009,pen:.17});
  blob(stern,[[-.19,.339,.41],[.19,.339,.41]],black,satin,.028,{n:7,r0:.009,r1:.009});t.under([.09,.19],4.23);
 }
 }});
export const pack={...base,openers:(kit,api)=>({[key]:clam(kit,api,{end:E,low:.28,pin:[.35,.17],engine:ctx=>{motor(kit,api,ctx,{D:1.02,end:E,kind:'six',cover:'#a4a6a4',len:1.04,rad:.29,block:[.19,.19,.19]});hubs(kit,api,ctx);}})})};
