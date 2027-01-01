// 1968 original US 6216 Python (Dream Rod/Tiger Shark), not the later
// Cheetah-named RLC reissue. Clear backlight to the deck; black roof cap;
// four same medium bearing wheels; the original asymmetric silver base
// carries the front/rear fascias and the US twin-carb engine, fixed in
// an actual open hood aperture rather than overlaying an opaque panel.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=1';
import{fit}from'./road100-sport.js?v=1';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=3';
import{lin,STRIDE}from'./mesh.js?v=5';
const key='vintage-6216-us-red',F=.94,WB=2.40,Z=F+WB,L=4.22,A=.98,B=1.62;
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.326,clearance:.028,fairing:.057,crisp:.012,shoulder:[.053,.038],sidewall:[.006,.008],arches:[[.353,.013,0,1],[.353,.013,0,1]],well:.49,columns:18,eye:.13,
 body:[[0,.614,.664,.604],[.05,.642,.710,.705],[.19,.690,.756,.800],[.38,.743,.801,.866],[.62,.798,.835,.910],[.80,.825,.855,.921],[.94,.837,.858,.928],[1.10,.848,.855,.930],[1.32,.859,.855,.926],[1.52,.872,.860,.915],[1.70,.880,.875,.899],[1.96,.885,.878,.889],[2.20,.893,.881,.883],[2.46,.900,.889,.885],[2.72,.904,.895,.891],[2.96,.904,.898,.900],[3.19,.902,.901,.914],[3.34,.899,.901,.923],[3.53,.906,.907,.927],[3.75,.914,.911,.927],[3.98,.911,.906,.920],[4.17,.874,.879,.874],[4.22,.842,.850,.838]],
 nose:[[.33,.150],[.43,.08],[.55,.035],[.67,.008],[.73,.021]],tail:[[.32,.145],[.46,.08],[.63,.018],[.78,.004],[.84,.017]],sweep:[.083,.035],
 relief:(x,y,dir)=>dir<0?.075*(1-Math.min(1,x/.73))*(.3+.7*smooth((y-.38)/.25)):0,
 roof:[[1.66,.891],[1.79,1.016],[1.97,1.218],[2.12,1.398],[2.30,1.457],[2.61,1.463],[2.87,1.454],[3.00,1.436],[3.10,1.318],[3.18,1.090],[3.23,.904]],
 cabin:{a:1.64,b:2.20,c:3.00,d:3.23,base:.738,roof:.655,door:2.83,quarter:2.96,crown:.020,round:.048,blend:.14,margin:[.955,.94],header:.048,trim:.017,low:.12,flat:true,solo:true,cap:'#1c2929',own:true,matt:true,glassTint:'#81918a',screenInset:[[.035,.96],[.025,.96]],pull:[.03,.016,-.012,-.036]},
 seat:2.46,trimming:['#dfd0ad','#cdbb92'],dash:[.96,0],
 lid:{start:A,end:B,half:d=>.392-.018*bump(d-A,.14)-.016*bump(d-B,.14),open:.53,c:'#141719',m:[.59,.02,.24]},
 bonnet(d,x,{yc,yh,f,t}){const front=.052*bump(x-.723,.116)*smooth(d/.25)*(1-smooth((d-1.50)/.32))*(1-t),fin=.046*bump(x-.752,.086)*bump(d-3.76,.53)*(1-t);return mix(yc,yh,f*f)+front+fin;},
 sideWidth(d,y,{w,t,top,axles}){
  const swage=.711+.098*smooth((d-.24)/1.12)+.029*smooth((d-2.67)/.65);
  const flank=smooth((d-.19)/.35)*(1-smooth((d-3.92)/.29));
  const arch=.013*bump(d-F,.41)+.019*bump(d-Z,.46);
  return Math.min(.948,w-.032*t*t-.057*smooth((.498-y)/.20)
   +flank*(.023*bump(y-swage,.05)-.021*bump(y-.57,.115))
   +arch*(1-smooth((y-.62)/.163))+lipOver(axles,d,y,top,.011));
 },
 hem:(d,o)=>Math.max(.326+.116*bump(d,.47)+.134*bump(d-L,.53),o),floor:()=>.326},[.323,.323])(WB);
const wheel={...five,count:5,width:.032,holes:undefined,lip:.019,dish:.036,bright:true,polished:true,hub:true,taper:[1.13,1.26,1.57,1.74],cap:'#d1d3d3',tone:'#bfc4c4',caliper:'#383738'};
const cast=lin('#c5c6c0'),black=lin('#161a1a'),ruby=lin('#ae2f20'),alloy=lin('#c5bd9d'),cream=lin('#e0d4b5');
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const{ctx,g,G,dz,hi,close,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,drum,box,blob,beam,line,joint,paint,PAINT,satin,C,LIGHT}=t,zinc=t.kit.METAL,metal=[cast,zinc],shut=t.tint(paint,.47);
 // US tooling: lower zinc front face split across casting, an
 // asymmetrical black grille in the passenger-side silver bumper.
 blob(prow,[[-.74,.341,.568],[-.46,.323,.594],[0,.312,.598],[.51,.323,.593],[.74,.341,.568]],cast,zinc,.015,{n:hi?18:7,r0:.012,r1:.012});
 blob(prow,[[.19,.384,.522],[.58,.384,.522]],black,satin,.030,{n:hi?9:5,r0:.012,r1:.012});
 if(hi){line(prow,[[.11,.355],[.11,.566]],.008,cast,zinc,.028);for(let j=0;j<3;j++)line(prow,[[.22,.414+j*.033],[.56,.414+j*.033]],.004,lin('#464744'),satin,.034);}
 // The complete rear face belongs to the unpainted US base.
 blob(stern,[[-.79,.337,.740],[-.61,.323,.775],[0,.326,.778],[.62,.320,.770],[.79,.338,.738]],cast,zinc,.012,{n:hi?18:7,r0:.014,r1:.014});
 // The physical red left rectangular tail is paired with vertical
 // molded bright exhaust outlets on the other half of the rear.
 if(hi)blob(stern,[[-.698,.565,.707],[-.163,.565,.707]],lin('#68342a'),satin,.019,{n:15,r0:.016,r1:.016});
 blob(stern,[[-.68,.577,.695],[-.18,.577,.695]],ruby,LIGHT,.025,{n:hi?12:6,r0:.010,r1:.010});
 if(hi){blob(stern,[[.36,.408,.709],[.69,.408,.71]],cast,zinc,.022,{n:10,r0:.008,r1:.008});line(stern,[[.34,.369],[.34,.724]],.006,lin('#979996'),satin,.025);}
 // Sample the back panel at every point on the rim. The lower sockets
 // are inset further forward than the upper pair on this sloping casting.
 for(let i=0;i<4;i++){
  const y=.452+i*.066;
  const ring=(section,col,mat)=>grid(g,range(pick(20,14,9,6),u=>{
   const a=u*2*Math.PI;
   return section.map(([r,l])=>stern(.56+r*Math.cos(a),y+r*Math.sin(a),l));
  }),col,mat);
  ring([[.032,.019],[.031,.039],[.028,.044],[.021,.044]],cast,zinc);
  ring([[.021,.044],[.018,.030],[.0005,.029]],black,satin);
 }
 twin(()=>{
  // Original chassis is exposed as a thick silver rocker, from the
  // front arch to the rear arch, and neither body side is a donor mesh.
  grid(g,range(pick(22,16,9,5),u=>[[.331,.001],[.344,.023],[.397,.023],[.415,.003]].map(([y,h])=>side(mix(1.30,2.98,u),y,h))),cast,zinc,true);
  if(hi){line(side,[[1.71,.839],[1.75,.543],[1.79,.415],[2.86,.415],[2.93,.735],[2.94,.889]],.004,shut,satin,.006);line(side,[[2.69,.825],[2.83,.825]],.009,cast,zinc,.014);
   // Thin sculpted top fender channels, part of the red cast shell.
   line(bonnet,[[.13,.53],[.28,.65],[.78,.72],[1.23,.70],[1.55,.65]],.008,paint,PAINT,.008);
   line(bonnet,[[3.08,.73],[3.55,.76],[4.00,.72]],.009,paint,PAINT,.008);}
 });
 if(!far)box(0,.325,2.13,1.33,.048,3.37,cast,zinc);
 // Original US molded cream seat insert has separate headrests,
 // a bench-like seat base, simple dash and one molded left-hand steering wheel.
 const hide=C(.61,.04,.27),seatD=2.45;
 box(0,.394,2.35,1.25,.073,1.50,cream,hide);box(0,.82,1.80,1.09,.15,.20,cream,hide);
 for(const x of [-.336,.336]){
  g.loft([[2.01,.23,.49,.62],[2.17,.268,.49,.68],[2.45,.251,.49,.67],[2.53,.221,.49,.62]].map(([d,w,bot,top])=>({x,z:dz(d),w,top,bot,e:3.4})),{seg:hi?16:7,sub:1,c:cream,m:hide});
  g.loft([[2.40,.22,.62,1.18],[2.49,.25,.61,1.24],[2.56,.235,.61,1.22],[2.62,.20,.62,1.15]].map(([d,w,bot,top])=>({x,z:dz(d),w,top,bot,e:3.4})),{seg:hi?17:8,sub:1,c:cream,m:hide});
  g.loft([[2.54,.11,1.15,1.315],[2.61,.15,1.16,1.35],[2.69,.13,1.15,1.33]].map(([d,w,bot,top])=>({x,z:dz(d),w,top,bot,e:3.4})),{seg:hi?13:7,sub:1,c:cream,m:hide});
 }
 if(hi){let x=-.33,y=1.054,d=1.98;rod([[x,.86,1.81],[x,y,d]],.017,cream,hide,8);const at=(a,r)=>[x+r*Math.cos(a),y+.85*r*Math.sin(a),dz(d-.37*r*Math.sin(a))],start=g.n;g.tube(range(26,u=>at(u*2*Math.PI,.132)),.013,.013,{sides:7,c:cream,m:hide});for(const i of [0,Math.PI])g.tube([at(i,.014),at(i,.118)],.013,.013,{sides:6,c:cream,m:hide});if(close)for(let i=start;i<g.n;i++){let o=i*STRIDE;g.v[o+13]=x;g.v[o+14]=y;g.v[o+15]=dz(d);g.v[o+16]=3;}}
 // US exposed dual four-barrel cast carburetors. Separate sculpted
 // valve banks, eight embossed bolts and two gold-tinted cast intakes.
 const D=1.28;
 box(0,.68,D,.58,.25,.61,cast,zinc);g.loft([{z:dz(.96),w:.20,bot:.72,top:.91,e:3.4},{z:dz(1.04),w:.28,bot:.71,top:.96,e:3.7},{z:dz(1.49),w:.28,bot:.72,top:.96,e:3.7},{z:dz(1.58),w:.20,bot:.72,top:.90,e:3.4}],{seg:hi?16:7,sub:1,c:alloy,m:zinc});
 twin(()=>{g.loft([[1.00,.085,.80,.994],[1.06,.119,.80,1.041],[1.49,.116,.81,1.037],[1.55,.08,.81,.987]].map(([d,w,bot,top])=>({z:dz(d),x:.252,w,top,bot,e:3.6})),{seg:hi?17:8,sub:1,c:alloy,m:zinc});if(hi)for(let j=0;j<4;j++){let d=1.10+j*.097;drum([.25,1.046,d],'y',[[.022,-.005],[.029,.005],[.022,.014],[.001,.014]],cast,zinc,12);}});
 for(const d of [1.17,1.39]){
  drum([0,1.06,d],'y',[[.002,-.08],[.110,-.078],[.114,-.016],[.097,.038],[.076,.070],[.001,.070]],alloy,zinc,hi?20:10);
  // Two separate four-barrel carburetors with rolled alloy throats.
  drum([0,1.134,d],'y',[[.087,-.007],[.096,.003],[.092,.012],[.001,.012]],cast,zinc,pick(22,16,10,7));
  for(const x of [-.037,.037])for(const offset of [-.037,.037]){
   const centre=[x,1.146,d+offset],n=pick(14,10,7,5);
   drum(centre,'y',[[.034,-.002],[.032,.014],[.026,.016]],alloy,zinc,n);
   drum(centre,'y',[[.026,.016],[.023,.004],[.001,.003]],black,satin,n);
  }
 }
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
