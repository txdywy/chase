// JDK37 2025 Ferrari Heritage Set's 312 P component, not the later JPM48 RLC
// model or any original 1970 redline. Same verified physical retool family,
// edition-specific red seats, chrome-plated chassis, deep-dish redline
// five-spokes and authentic #25 in native vectors, with real rear clamshell.
import {pack as original} from './road26f.js?v=4';
import {donorPack} from './road100-donor.js?v=3';
import {mix,smooth,bump} from './road100-trim.js?v=1';
import {clubTools} from './roadclub.js?v=5';
import {lin} from './mesh.js?v=5';
const key='designer-jdk37-312p',donor='p312';
const white=lin('#f3f0e4'),ink=lin('#111317'),cast=lin('#c9c9c3'),red=lin('#af0a19');
const wheel={count:5,twist:0,width:.031,lip:.014,dish:.018,bright:true,polished:true,hub:true,holes:undefined,cap:'#d4d7d8',tone:'#c4c7c7',taper:[1.03,.79,1.40,1.97],caliper:'#343434',front:undefined};
const hinge=[7,0,.700,2.520];
// Horizontal strips preserve the round shoulder of the 2 and the square
// upper bar of the 5. Sample across the paint to follow the nose curvature.
function roundel(ctx,kit,p,x,y,rx,ry,l,flip){
 const {g,hero,close,hi}=ctx,{grid,range,C}=kit,mat=C(.46,.04,.34);
 const at=(u,v,h)=>p(x+rx*u,y+ry*v,l+h);
 grid(g,range(hero?24:close?16:hi?10:6,t=>{
  const a=(t-.5)*Math.PI;
  return range(close?6:2,j=>at((2*j-1)*Math.cos(a),Math.sin(a),0));
 }),white,mat,flip);
 const band=rows=>grid(g,rows.map(([v,a,b])=>[at(a,v,.005),at(b,v,.005)]),ink,mat,flip);
 band([[.198,-.656,-.481],[.314,-.648,-.474],[.379,-.623,-.427],[.419,-.589,-.384]]);
 band([[.393,-.609,-.187],[.480,-.554,-.215],[.534,-.488,-.303],[.554,-.413,-.36]]);
 band([[.418,-.417,-.193],[.362,-.375,-.162],[.280,-.346,-.150],[.175,-.369,-.167],
       [.065,-.426,-.216],[-.352,-.678,-.449]]);
 band([[-.510,-.684,-.086],[-.336,-.677,-.086]]);
 band([[.39,.064,.659],[.552,.064,.659]]);
 band([[.011,.064,.233],[.411,.064,.233]]);
 band([[.008,.108,.652],[.151,.064,.648]]);
 band([[-.443,.473,.613],[-.348,.488,.657],[.133,.488,.648]]);
 band([[-.505,.158,.531],[-.455,.098,.617],[-.343,.072,.65]]);
 band([[-.352,.071,.239],[-.187,.071,.239]]);
}
function rearNumber(ctx,kit){
 const p=(x,d,l)=>ctx.bonnet(d,x,l);
 roundel(ctx,kit,p,0,3.615,.257,.248,.012,true);
}
const after=(ctx,kit,tools)=>{
 const {g,G,hero,hi,close,side,bonnet}=ctx,{grid,range,METAL,C}=kit;
 // Original chrome-plated base panel; not a decorative floating plate.
 if(hi){const {box}=clubTools(kit).shop(ctx);box(0,.051,2.07,1.40,.020,1.42,cast,METAL);}
 // JDK37 rear view 16: the bright cast crossmember and ribbed transaxle
 // sit under the exhausts. Attach to the fixed chassis, below the tail cut.
 if(close){
  const {rod,drum,box}=clubTools(kit).shop(ctx);
  drum([0,.193,3.877],'z',[[.073,-.12],[.091,-.053],[.092,.053],[.075,.067],[.002,.067]],cast,METAL,hero?20:12);
  for(const d of [3.84,3.87,3.90])box(0,.191,d,.199,.124,.009,cast,METAL);
  for(const s of [-1,1]){
   rod([[s*.07,.172,3.894],[s*.276,.145,3.80],[s*.495,.19,3.63]],.018,cast,METAL,8);
   rod([[s*.056,.25,3.89],[s*.238,.21,3.80],[s*.486,.231,3.63]],.013,cast,METAL,7);
   if(hero)for(const h of [.168,.213])drum([s*.043,h,3.948],'z',[[.011,-.005],[.010,.006],[.001,.008]],cast,METAL,6);
  }
 }
 // Deep-dish silver Neo-Classics redlines: each only follows its real axle.
 const {hoop}=tools;
 for(const k of [0,1]){const r=k?G.rR:G.rF;hoop(ctx,k,[[r-.021,.002],[r-.023,.006],[r-.040,.006],[r-.043,.002]],red,kit.enamel,hero?30:close?20:12);}
 const top=(x,d,l)=>bonnet(d,-x,l);
 roundel(ctx,kit,top,0,.658,.277,.288,.012,false);
 for(const s of [-1,1]){
  const p=(x,y,l)=>{const d=1.964-s*x,q=side(d,Math.min(y,.642),l);
   // The separate sill stands proud of the door below the lower shut line.
   const sill=(.952+.012*smooth((d-1.4)/.6))*1.004+l;
   return [s*mix(sill,q[0],smooth((y-.308)/.072)),q[1],q[2]];};
  roundel(ctx,kit,p,0,.457,.269,.243,.011,s<0);
 }
 // Tiny genuine yellow shield approximation, no printed source image.
 if(hi){
  const yellow=lin('#e5c62b'),mat=C(.50,.05,.26);
  grid(g,[[top(-.029,.277,.013),top(.029,.277,.013)],[top(-.031,.347,.013),top(.031,.347,.013)]],yellow,mat);
  if(close){
   grid(g,[[top(-.006,.289,.017),top(.011,.289,.017)],[top(-.013,.329,.017),top(.005,.329,.017)]],ink,mat);
   // Paired recessed channels on either side of the centre apron.
   for(const s of [-1,1])grid(g,range(10,u=>{
    const d=1.018+.302*u,x=s*(.351+.035*u);
    return [[-.044,.006],[-.029,.012],[.028,.012],[.04,.005]].map(([v,h])=>bonnet(d,x+v,h));
   }),lin('#750a12'),mat,s<0);
  }
  for(const s of [-1,1]){
   const p=(d,y,l)=>{const q=side(d,y,l);return [s*q[0],q[1],q[2]];};
   grid(g,[[p(1.60,.562,.010),p(1.69,.562,.010)],[p(1.607,.495,.010),p(1.683,.495,.010)],[p(1.645,.477,.010),p(1.646,.477,.010)]],yellow,mat,s<0);
   grid(g,[[p(1.64,.548,.013),p(1.656,.531,.013)],[p(1.63,.513,.013),p(1.66,.51,.013)]],ink,mat,s<0);
  }
 }
 // In the driving mesh the rear cover is fixed. In hero mode, geometry
 // must be created by the opening callback with the same exact hinge.
 if(!hero)rearNumber(ctx,kit);
};
// The Heritage casting carries a flatter tail with a raised trailing edge.
// Keep these stations local so the earlier 312 P retains its own tooling.
const heritage={
 elitePrecisionLOD:true,fan:24,columns:13,
 body:[[0,.253,.265,.800],[.08,.286,.318,.855],[.25,.339,.431,.910],[.45,.401,.567,.944],
 [.65,.466,.693,.967],[.85,.528,.785,.973],[1.01,.562,.811,.977],[1.16,.594,.806,.974],
 [1.35,.626,.752,.971],[1.58,.663,.701,.965],[2,.69,.702,.958],[2.42,.712,.720,.956],
 [2.60,.728,.746,.963],[2.85,.745,.805,.981],[3.10,.751,.851,.987],[3.30,.749,.864,.989],
 [3.54,.737,.854,.987],[3.81,.721,.826,.978],[4.016,.715,.787,.962],
 [4.116,.731,.783,.943],[4.18,.739,.763,.933]],
 tail:[[.27,.228],[.34,.127],[.42,.068],[.52,.043],[.60,.024],[.667,.014],[.738,0]],
 bonnet(d,x,{yc,yh,t}){
  const bow=bump(d-.88,.59)*bump(x-.423,.079);
  return mix(yc,yh,smooth((t-.415)/.585))-.016*bow+.008*bump(d-3.60,.46)*bump(x,.31);
 }
};
export const pack=donorPack([{pack:original,car:donor,wheel,shape:{...heritage,rhd:true,trimming:['#8c1820','#78232a',true]},cars:{[key]:{open:true,after,bay:(ctx,kit,api)=>{api.moving(ctx,hinge,()=>rearNumber(ctx,kit));}}}}]);
