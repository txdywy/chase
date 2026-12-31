// JGL49 MoMA Jaguar E-Type Roadster 1963. Exact opalescent dark blue,
// silver wire wheels, open top and forward pivoting integral bonnet.
// Independently modeled from official detailed closed and open photographs.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit,clam,motor,hubs,wipers}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='designer-jgl49',L=4.42,F=.78,WB=2.438,Z=F+WB,E=1.93;
const shape=fit({...shell,eliteCompactLOD:true,elitePrecisionLOD:true,fan:28,front:F,length:L,ownDoors:true,sill:.185,clearance:.030,fairing:.095,crisp:.013,shoulder:[.118,.098],well:.54,arches:[[.359,.012,0,1],[.359,.012,0,1]],
 body:[[0,.445,.445,.46],[.06,.494,.491,.52],[.17,.548,.562,.625],[.35,.594,.672,.72],[.58,.641,.741,.789],[.78,.675,.764,.806],[.99,.703,.773,.800],[1.24,.746,.757,.773],[1.52,.776,.758,.753],[1.78,.797,.768,.738],[1.96,.806,.780,.736],[2.21,.807,.782,.727],[2.48,.792,.770,.728],[2.77,.785,.778,.755],[3.00,.778,.791,.792],[3.22,.760,.797,.815],[3.48,.737,.769,.802],[3.72,.701,.725,.751],[4.00,.640,.673,.678],[4.23,.565,.590,.582],[4.36,.515,.525,.493],[4.42,.488,.491,.450]],
 nose:[[.22,.035],[.29,.016],[.36,.004],[.43,.010],[.50,.030]],tail:[[.20,.033],[.28,.012],[.43,.015],[.48,.026]],sweep:[.19,.16],
 cabin:{a:1.90,b:2.19,c:3.06,d:3.12,base:.636,roof:.57,door:2.91,quarter:3.12,open:{foot:[1.91,.637],top:[2.145,.571,1.205],bow:.07,plain:true},chrome:true,crown:.023,round:.063,margin:[.95,.86],low:.22},seat:2.74,trimming:['#d7d3c6','#1d242b',true],columns:15,
 lid:{open:.405,start:2.055,end:3.10,half:d=>mix(.51,.65,smooth((d-2.04)/.25))*mix(.78,1,smooth((3.10-d)/.18)),c:'#161c22',m:[.72,.04,.2]},
 bonnet(d,x,{yc,yh,f}){const front=smooth(d/.26)*(1-smooth((d-1.74)/.2));return yc+(yh-yc)*smooth(f)+.065*front*bump(x,.26)+.012*front*bump(x-.58,.12);},
 sideWidth(d,y,{w,t,top,axles}){return w-.015*t*t-.034*smooth((.38-y)/.19)+.012*bump(d-F,.43)+.020*bump(d-Z,.46)+lipOver(axles,d,y,top,.013);},
 hem:(d,o)=>Math.max(o,.185),floor:()=>.185,eye:.16},[.331,.331])(WB);
const wheel={...five,visualRatio:.705,count:14,width:.0048,lip:.017,dish:.017,tone:'#d1d3d3',cap:'#e1e1de',capRadius:.045,bright:true,polished:true,lace:2,hub:true,eliteRoadCount:10};
const black=lin('#15191e'),ivory=lin('#d7d3c7'),dark=lin('#232630'),chrome=lin('#cacdd2'),wood=lin('#98613a'),red=lin('#a6272f'),white=lin('#e6e7e4');
const base=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,prow,stern,side,bonnet,twin,grid,range,line,mouth,beam,joint,trim,rod,disc,blob,box,drum,paint,PAINT,ink,clear,LENS,LIGHT,gloss,satin,ruby,C}=t,body=[paint,PAINT],darkM=[black,satin],metal=[chrome,C(.19,.82,.50)];
 // Covered oval recessed E-Type headlamps, distinctive central oval
 // intake and separated chrome bumper spars.
 twin(()=>{
  // Project concentric lens sections onto the swept wing.
  const lens=(rings,c,m)=>grid(g,rings.map(([r,h])=>range(hero?32:close?20:hi?12:8,u=>{
   const q=2*Math.PI*u,v=r*Math.cos(q);
   return bonnet(.304+.164*v,.495+.089*r*Math.sin(q)+.043*v,h);
  })),c,m,true);
  lens([[1,.006],[.89,.018]],...metal);
  lens([[.89,.018],[.80,.019]],black,satin);
  lens([[.80,.019],[.58,.03],[.01,.038]],lin('#b6c3c9'),C(.13,.52,.83));
  if(hi)lens([[.51,.034],[.43,.035]],white,LENS);
  rod([[.255,.31,-.038],[.40,.312,-.018],[.525,.318,.04],[.624,.326,.136],[.686,.337,.233],[.734,.345,.364]],.026,...metal,close?10:5);
  rod([[.21,.318,4.446],[.39,.32,4.404],[.515,.326,4.316],[.615,.332,4.18],[.706,.34,3.954],[.771,.351,3.715],[.80,.356,3.60]],.026,...metal,close?10:5);
  if(hi){
   rod([[.28,.278,-.036],[.28,.306,-.063],[.28,.39,-.062],[.28,.419,-.036]],.031,...metal,10);
   rod([[.36,.26,4.393],[.36,.30,4.434],[.36,.388,4.426]],.027,...metal,8);
   rod([[.609,.407,.139],[.684,.417,.234],[.72,.421,.326]],.021,white,LENS,8);
  }
  rod([[.42,.407,4.366],[.519,.411,4.286],[.60,.415,4.173]],.035,...metal,8);
  rod([[.424,.407,4.375],[.529,.411,4.295],[.613,.415,4.18]],.031,ruby,LIGHT,8);
 });
 mouth(prow,[[-.02,.273,.452],[.13,.28,.445],[.234,.308,.417],[.274,.345,.383]],.008,darkM,.011);
 if(hi){
  twin(()=>line(prow,[[0,.36],[.269,.36]],.009,...metal,.025));
  disc(prow,0,.36,.033,[[.045,.034,.006,...metal],[.034,.001,.009,red,gloss]],1);
 }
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
  g.loft([[2.89,1.05,.764,.828],[2.99,1.25,.758,.874],[3.11,1.32,.757,.883],[3.26,1.22,.753,.84],[3.36,1,.753,.793]].map(([d,w,bot,top])=>({z:dz(d),x:0,w,bot,top,e:3})),{seg:close?24:12,sub:1,c:black,m:satin});
  twin(()=>rod([[.627,.802,2.12],[.63,.794,2.7],[.652,.8,2.94],[.649,.818,3.12],[.57,.811,3.265]],.009,...metal,6));
  // Sparkling 'JAGUAR' badge on real tail. Twin center exhausts
  // and exposed opening for number plate.
  const{letters}=clubTools(t.kit);letters(g,(x,y,l)=>bonnet(3.91+y,x,l),'JAGUAR',0,0,.27,.060,chrome,metal[1],{lift:.009,pen:.17});
  blob(stern,[[-.19,.339,.41],[.19,.339,.41]],black,satin,.028,{n:7,r0:.009,r1:.009});t.under([.09,.19],4.23);
 }
 }});
export const pack={...base,openers:(kit,api)=>({[key]:clam(kit,api,{end:E,low:.28,pin:[.35,.17],engine:ctx=>{motor(kit,api,ctx,{D:1.02,end:E,kind:'six',cover:'#a4a6a4',len:1.04,rad:.29,block:[.19,.19,.19]});const {rod,form}=api.tools(ctx),metal=[chrome,kit.CHROME];
 const y=Math.min(...[.5,.76,1.02,1.28,1.54].flatMap(d=>[0,.17,.34].map(x=>ctx.bonnet(d,x)[1])))-.052;
 for(const x of [-.084,.084]){
  form(x,[[.546,.052,y-.01,y+.015],[.584,.085,y-.018,y+.039],[1.46,.085,y-.018,y+.039],[1.497,.052,y-.01,y+.015]],...metal,{e:3,seg:16});
  for(const dx of [-.016,0,.016])rod([[x+dx,y+.038,.601],[x+dx,y+.038,1.44]],.0035,...metal,5);
 }
 hubs(kit,api,ctx);}})})};
