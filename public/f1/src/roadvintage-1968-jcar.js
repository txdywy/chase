// Mattel 6214: original 1968 USA green Spectraflame Ford J-Car.
// Clear glazing, right-hand drive, four medium bearing redline wheels,
// white period number 1 stickers and black/white Ford rocker stripes.
// The rear engine hatch is genuinely hinged at the tail, exposing the
// unpainted casting, not a recreated 2010 RLC version.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';
import{fit}from'./road100-sport.js?v=2';
import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';
import{parts26}from'./road26f.js?v=4';
import{clubTools}from'./roadclub.js?v=5';
import{lin}from'./mesh.js?v=5';
const key='vintage-6214-us-green',F=.89,WB=2.41,Z=F+WB,L=4.17,E=2.43;
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,rhd:true,front:F,length:L,sill:.235,clearance:.024,fairing:.077,crisp:.012,shoulder:[.145,.082],sidewall:[.006,.008],arches:[[.356,.012,0,1],[.356,.012,0,1]],well:.49,columns:18,eye:.12,
 body:[[0,.346,.442,.40],[.065,.362,.482,.57],[.18,.395,.566,.735],[.36,.437,.651,.842],[.58,.501,.737,.901],[.76,.557,.777,.924],[.89,.592,.789,.93],[1.08,.659,.784,.927],[1.27,.701,.763,.900],[1.46,.733,.751,.872],[1.70,.75,.749,.857],[1.94,.763,.756,.860],[2.19,.773,.770,.871],[2.43,.995,.774,.893],[2.55,.995,.778,.904],[2.79,.988,.779,.920],[3.03,.965,.781,.925],[3.30,.939,.779,.929],[3.58,.918,.765,.922],[3.84,.895,.735,.907],[4.02,.863,.691,.886],[4.17,.815,.641,.853]],
 roof:[[1.32,.718],[1.46,.774],[1.64,.883],[1.82,.987],[1.98,1.063],[2.16,1.079],[2.33,1.067],[2.43,1.043],[2.46,.989]],
 cabin:{a:1.32,b:1.95,c:2.33,d:2.46,base:.626,roof:.455,door:2.26,quarter:2.31,crown:.020,round:.057,blend:.23,margin:[.94,.79],header:.047,trim:.018,low:.16,flat:true,closed:true,periodSeat:true,glassTint:'#7e8989',screenInset:[[.06,.91],[.2,.82]],pull:[.052,.03,-.017,-.035]},
 seat:2.04,trimming:['#20211f','#252625'],nose:[[.24,.075],[.31,.024],[.40,.012],[.51,.026]],tail:[[.245,.05],[.34,.02],[.52,.008],[.64,.014]],sweep:[.14,.035],
 // Continuous swept nose: the two rounded fenders frame a low central deck.
 shoulderAt:d=>[.106+.096*bump(d-F,.53)+.045*bump(d-Z,.56),.060+.100*bump(d-F,.54)+.022*bump(d-Z,.57)],
 bonnet(d,x,{yc,yh,f,t}){if(d>=E){const taper=smooth((d-E)/(L-E)),edge=.453-.092*taper;
   const k=Math.max(f**7,smooth((x-edge)/.145));
   const haunch=.024*bump(x-.697,.113)*bump(d-Z,.71);
   return mix(yc,yh,k)+haunch+.011*bump(x-edge,.035)*smooth((d-E)/.12);}
  const h=mix(yc,yh,f*f),dish=.048*bump(d-.81,.155)*Math.pow(Math.max(0,1-(x/.32)**8),.6)*smooth((d-.53)/.10)*smooth((1.03-d)/.08);return h+.034*bump(x-.564,.153)*bump(d-.86,.646)*(1-t)-dish*(1-t);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.949,w-.009-.028*t*t-.022*bump(y-.493,.128)*bump(d-1.975,.81)+.011*bump(y-.693,.055)*bump(d-2.09,1.13)+.013*bump(d-F,.44)+.015*bump(d-Z,.42)+lipOver(axles,d,y,top,.007));},hem:(d,o)=>Math.max(.235+.045*bump(d,.3)+.025*bump(d-L,.30),o),floor:()=>.235},[.323,.323])(WB);
const wheel={...five,count:5,width:.034,holes:undefined,lip:.019,dish:.036,bright:true,polished:true,hub:true,taper:[1.13,1.26,1.57,1.74],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738'};
const black=lin('#131615'),cast=lin('#c2c6c5'),paper=lin('#eeeae0'),red=lin('#ae2626'),green=lin('#155d40');
function numberOn(t,surface,a,b,r,ry=1){
 const{g,grid,range,pick,satin}=t,k=pick(28,22,14,8);
 // Cut-out period paper decal geometry lies on the exact curved panel.
 grid(g,range(k,u=>[1,.68,.32,.001].map(v=>surface(a+r*v*Math.cos(u*2*Math.PI),b+r*ry*v*Math.sin(u*2*Math.PI),.008))),paper,satin,true);
 const poly=pts=>grid(g,[[...pts.slice(0,2)],[...pts.slice(2,4)]].map(row=>row.map(([x,y])=>surface(a+r*x,b+r*ry*y,.012))),black,satin,true);
 poly([[-.075,-.66],[.22,-.66],[-.075,.53],[.22,.53]]);
 poly([[-.38,.33],[-.075,.62],[-.38,.10],[-.075,.32]]);
 poly([[-.34,-.68],[.43,-.68],[-.34,-.44],[.43,-.44]]);
}
const base=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,ctx,dz,hi,close,hero,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,drum,box,blob,beam,line,joint,paint,PAINT,satin,C,LIGHT}=t,zinc=t.kit.METAL,shut=t.tint(paint,.43),metal=[cast,zinc];
 // Each pressed slot has a shaded throat and a raised rolled trailing lip.
 function louver(d,left,right,w){
  const slots=range(close?6:3,u=>{
   const x=mix(left,right,u),f=.28+.72*smooth(u*5)*smooth((1-u)*5);
   return [[-.5,.004],[-.23,.005],[.08,.014],[.29,.015],[.5,.004]].map(([v,h])=>bonnet(d+v*w*f,x,h*f));
  });
  grid(g,slots.map(row=>row.slice(0,3)),t.tint(paint,.22),satin,true);
  grid(g,slots.map(row=>row.slice(2)),paint,PAINT,true);
 }
 // Sculpted low nose, body-coloured enclosed headlamp panel outlines and
 // rectangular central cast radiator recess. No clear modern LED lenses.
 if(hi)twin(()=>{
  // Stamped lamp surrounds follow the fender, including the inboard return.
  const lamp=[[.108,.414],[.164,.485],[.25,.608],[.31,.699],[.365,.746],[.407,.714],[.372,.620],[.255,.491],[.166,.421],[.108,.414]];
  line(bonnet,t.dense(lamp,.034),.005,shut,satin,.008);
  if(close)line(bonnet,t.dense(lamp.slice(1,6),.026),.004,paint,PAINT,.014);
  for(let j=0;j<6;j++)louver(.986+j*.032,.49,.603,.021);
  line(bonnet,[[.31,.30],[.63,.30],[.69,.32]],.009,paint,PAINT,.008);
  line(side,[[1.29,.63],[1.34,.37],[E-.025,.37],[E-.025,.747]],.005,shut,satin,.005);
 });
 grid(g,range(12,u=>range(13,v=>bonnet(mix(.72,.92,u),mix(-.25,.25,v),.015))),t.tint(paint,.60),satin,true);
 for(const d of [.675,.970])line(bonnet,[[d,-.29],[d,.29]],.011,paint,PAINT,.013);
 for(const x of [-.29,.29])line(bonnet,[[.68,x],[.96,x]],.011,paint,PAINT,.012);
 // Tail's broad painted face and recessed rectangular exhaust grille.
 if(hi)beam(stern,.38,[[.504,.008],[.509,.022],[.519,.022],[.524,.008]],undefined,[paint,PAINT]);
 blob(stern,[[-.40,.27,.50],[0,.27,.51],[.40,.27,.50]],black,satin,.009,{n:hi?14:6,r0:.011,r1:.011});
 twin(()=>{
  blob(stern,[[.58,.47,.535],[.76,.47,.535]],red,LIGHT,.010,{n:8,r0:.008,r1:.008});
  drum([.73,.32,L-.006],'z',[[.038,-.022],[.042,.009],[.032,.019],[.001,.019]],cast,zinc,hi?14:8);
  if(hi){
   for(let j=0;j<7;j++)louver(3.691+j*.039,.568,.705,.026);
   line(bonnet,range(close?22:10,u=>[mix(2.55,4.04,u),.447-.092*smooth(u)]),.004,shut,satin,.006);
   line(stern,[[.375,.512],[.38,.506],[.404,.491],[.404,.274]],.009,paint,PAINT,.022);
   for(let i=0;i<6;i++){
    const x=.034+i*.064;
    line(stern,[[x,.285],[x,.397],[x,.492]],.006,lin('#363833'),satin,.016);
   }
   if(close)for(const y of [.336,.397,.458])line(stern,[[0,y],[.195,y],[.39,y]],.004,lin('#282926'),satin,.017);
  }
 });
 // Narrow cockpit-roof intake and box-shaped rear lid ridge.
 if(hi){const roofY=shape.roof.find(p=>p[0]===2.16)[1];g.loft([{z:dz(1.98),x:.29,w:.045,bot:roofY-.025,top:roofY+.027,e:4},{z:dz(2.07),x:.29,w:.058,bot:roofY-.012,top:roofY+.044,e:4},{z:dz(2.21),x:.29,w:.056,bot:roofY-.015,top:roofY+.024,e:4}],{seg:hi?11:6,sub:1,c:paint,m:PAINT});}
 if(!far){numberOn(t,(x,d,l)=>bonnet(d,x,l),0,.36,.174,1);
  twin(()=>{
   grid(g,range(pick(22,14,7,4),u=>[.285,.421].map(y=>side(mix(1.25,2.94,u),y,.013))),paper,satin,true);
   grid(g,range(pick(22,14,7,4),u=>[.302,.403].map(y=>side(mix(1.27,2.93,u),y,.019))),black,satin,true);
   line(side,[[1.27,.350],[2.93,.350]],.006,paper,satin,.021);
   grid(g,range(5,u=>[.285,.421].map(y=>side(mix(1.69,1.97,u),y,.024))),paper,satin,true);
  });
  for(const sign of [-1,1]){const at=(d,y,l)=>{const p=side(d,y,l);return [p[0]*sign,p[1],p[2]];};numberOn(t,(u,y,l)=>at(2.70-sign*(u-2.70),y,l),2.70,.592,.165,1);if(hi){const {letters}=clubTools(t.kit);letters(g,(d,y,l)=>at(1.83-sign*(d-1.83),y,l+.026),'FORD',1.83,.350,.224,.076,black,satin,{pen:.17});}}
 }
 // The flat original US chassis is unpainted; retain it beneath the lid.
 box(0,.235,2.10,1.35,.037,3.48,cast,zinc);
 if(hi){const{hoop}=parts26(t.kit);for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.001],[R-.020,.0035],[R-.033,.0035],[R-.035,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
export const pack={...base,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const {S}=ctx,r=ctx.G.rR,ax=Z;
 api.carve(ctx,[{pick:([x,y,d],i)=>i<parts.cabin&&Math.abs(x)<.80&&y<S.floor(d)+.017&&d>E-.02&&d<L-.16},
 {pick:(c,i)=>(i<parts.cabin||i>=parts.features)&&!(i>=parts.features&&(c[1]<.265||Math.abs(c[0])<.74&&(c[1]<.345&&c[2]<E+.6||Math.hypot(c[1]-r,c[2]-ax)<.15&&Math.abs(c[0])<.71))),cut:[[0,0,-1,-E],[0,-1,0,-.245]],hinge:[7,0,.31,4.08],back:(row,i)=>i<parts.cabin?[.0045,row[1]>.78&&row[2]-ctx.G.z0>E+.09?cast:ctx.paint.map(v=>v*.57),row[1]>.78&&row[2]-ctx.G.z0>E+.09?kit.METAL:ctx.PAINT]:null}],kit);
 const{g,G,dz}=ctx,{box,rod,drum,form}=api.tools(ctx),{grid,range}=kit,zinc=kit.METAL,grey=kit.C(.33,.70,.42);
 // Early US metal base itself forms the zinc-cast shallow engine bay,
 // two raised banks and transaxle detail.
 box(0,.303,3.28,1.33,.05,1.55,cast,zinc);box(0,.48,3.02,1.12,.28,.052,cast,zinc);
 box(0,.465,3.10,.47,.26,.62,cast,zinc);
 kit.pair(g,()=>{form(.25,[[2.74,.11,.48,.68],[2.83,.17,.48,.74],[3.37,.17,.49,.73],[3.46,.12,.49,.66]],cast,zinc,{e:3,seg:18});
 for(let i=0;i<4;i++)rod([[.20,.73,2.86+i*.128],[.31,.73,2.86+i*.128]],.011,cast,zinc,6);
 rod([[.34,.66,2.90],[.47,.54,3.00],[.53,.43,3.69]],.027,cast,zinc,8);
 // Metallic wheel wells remain in the fixed chassis when cover is raised.
 const R=G.rR+.045;grid(g,range(17,u=>{let q=mix(-Math.PI/2,Math.PI/2,u),d=Z+R*Math.sin(q),y=G.rR+R*Math.cos(q);return [[.47,y,dz(d)],[.71,y,dz(d)]]}),cast,zinc,true);
 });
 form(0,[[3.39,.18,.33,.57],[3.52,.27,.32,.61],[3.83,.24,.32,.57],[4.03,.17,.32,.46]],cast,zinc,{seg:20,e:3.2});
 drum([0,.56,3.91],'z',[[.002,-.04],[.097,-.035],[.10,.07],[.001,.07]],cast,zinc,16);
 box(0,.31,4.06,1.52,.07,.12,cast,zinc);
 // Rear hinge is visibly attached at the original rear edge.
 rod([[-.67,.31,4.08],[.67,.31,4.08]],.032,cast,zinc,10);void grey;
 }})};
