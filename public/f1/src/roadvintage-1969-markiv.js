// Original US 1969 lime 6257 Ford Mark IV, specifically the later Grand Prix
// casting (not the 1968 Ford J-Car). The original clear glazing, molded black
// interior, rounded nose and recessed body details are independently shaped.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';import{fit}from'./road100-sport.js?v=2';import{five,mix,unit,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=4';import{lin}from'./mesh.js?v=5';
const key='vintage-6257-us-lime',F=.95,WB=2.54,Z=F+WB,L=4.48,E=2.61,cast=lin('#c2c6c2'),black=lin('#222623');
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,rhd:true,front:F,length:L,sill:.246,clearance:.023,fairing:.062,crisp:.014,shoulder:[.09,.065],sidewall:[.005,.008],arches:[[.343,.013,0,1],[.345,.012,0,1]],well:d=>Math.min(.48,.24+.65*d),columns:18,eye:.245,
 body:[[0,.351,.397,.58],[.09,.392,.461,.70],[.21,.448,.525,.786],[.40,.525,.588,.859],[.65,.597,.695,.924],[.83,.652,.746,.950],[.95,.692,.781,.957],[1.14,.701,.766,.951],[1.34,.713,.732,.931],[1.53,.737,.725,.911],[1.73,.757,.753,.901],[1.96,.782,.783,.909],[2.18,.808,.813,.917],[2.38,.852,.833,.929],[2.61,1.012,.844,.944],[2.80,.998,.858,.952],[3.04,.973,.868,.961],[3.28,.946,.901,.967],[3.49,.925,.919,.967],[3.72,.891,.907,.955],[3.92,.851,.876,.928],[4.15,.803,.808,.88],[4.34,.747,.753,.806],[4.48,.697,.710,.735]],
 roof:[[1.47,.735],[1.62,.800],[1.79,.905],[1.95,1.006],[2.10,1.08],[2.24,1.095],[2.43,1.086],[2.53,1.057],[2.60,1.012]],
 cabin:{a:1.45,b:2.12,c:2.45,d:2.60,base:.675,roof:.47,door:2.40,quarter:2.49,drop:.13,crown:.025,round:.04,blend:.20,margin:[.94,.80],header:.059,trim:.015,low:.14,flat:true,closed:true,periodSeat:true,glassTint:'#68746e',screenInset:[[.045,.96],[.18,.86]],pull:[.052,.035,-.02,-.026]},seat:2.14,trimming:['#242826','#30332e'],
 nose:[[.245,.073],[.34,.022],[.41,.006],[.51,.024]],tail:[[.245,.075],[.37,.022],[.58,.005],[.70,.012]],sweep:[.144,.08],
 shoulderAt:d=>[.072+.087*bump(d-F,.59)+.055*bump(d-Z,.69),.059+.069*bump(d-F,.56)+.035*bump(d-Z,.61)],
 bonnet(d,x,{yc,yh,f,t}){if(d>=E)return mix(yc,yh,Math.max(f**6,smooth((x-.49)/.14)));const scoop=.071*bump(d-1.00,.27)*Math.pow(Math.max(0,1-(x/.33)**8),.7)*smooth((d-.71)/.13)*smooth((1.28-d)/.13);return mix(yc,yh,f*f)-scoop*(1-t)+.020*bump(x-.60,.12)*bump(d-F,.65)*(1-t);},
 sideWidth(d,y,{w,t,top,axles}){return Math.min(.974,w-.020*t*t-.009*bump(d-1.92,.60)*bump(y-.43,.15)+lipOver(axles,d,y,top,.008));},hem:(d,o)=>Math.max(.246+.041*bump(d,.32)+.046*bump(d-L,.33),o),floor:()=>.249},[.324,.324])(WB);
const wheel={...five,count:5,width:.028,holes:undefined,lip:.026,dish:.029,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738'};
const base=tailor(key,{shape,wheel,parts:t=>{
 const{g,G,dz,hi,close,far,twin,grid,range,pick,bonnet,side,prow,stern,rod,box,blob,line,paint,PAINT,satin}=t,m=t.kit.METAL,shut=t.tint(paint,.48);
 // Inverted US features rather than raised HK versions. The headlamp recess
 // is plain painted cast metal (no fabricated transparent lenses).
 if(hi)twin(()=>{line(bonnet,[[.17,.39],[.24,.52],[.44,.72],[.65,.77],[.74,.65],[.49,.48],[.17,.39]],.006,shut,satin,.011);line(side,[[1.46,.37],[1.46,.675],[2.48,.73],[2.48,.37]],.004,shut,satin,.009);line(side,[[E,.35],[E,.80]],.005,shut,satin,.010);
  // Top of US side fuel flap is a recessed rectangular line at rear fender.
  line(bonnet,[[2.78,.62],[2.78,.78],[3.0,.78],[3.0,.62],[2.78,.62]],.005,shut,satin,.012);
 });
 // Central cooling opening is a depressed cast dish framed by the sloping nose.
 // Roll the perimeter into the actual recessed surface, including the four corners.
 const mouth=(u,v,h)=>bonnet(.995+.216*u,(.306-.027*u-.028*u**8)*v,h);
 grid(g,range(pick(24,16,10,6),u=>range(15,v=>mouth(2*u-1,2*v-1,.006))),t.tint(paint,.67),satin,false);
 for(const sign of[-1,1]){
  const run=range(pick(24,15,9,5),u=>2*u-1);
  grid(g,run.map(u=>[[.94,.006],[.99,.012],[1.025,.011],[1.083,-.004]].map(([k,h])=>mouth(u,k*sign,h))),paint,PAINT,sign<0);
  grid(g,run.map(v=>[[.94,.006],[.99,.012],[1.025,.011],[1.083,-.004]].map(([k,h])=>mouth(k*sign,v,h))),paint,PAINT,sign>0);
 }
 // Production US roof left/right has a low molded scoop; body-colour
 // rectangular tail hatch panel and recessed short rear vents.
 if(hi){
  const y=1.085;g.loft([[2.21,.050,y-.038,y+.017],[2.27,.076,y-.035,y+.039],[2.41,.075,y-.032,y+.038],[2.48,.044,y-.030,y+.008]].map(([d,w,bot,top])=>({x:.29,z:dz(d),w,bot,top,e:3.6})),{seg:14,sub:1,c:paint,m:PAINT});
  for(const x of[-.18,.02])for(let j=0;j<4;j++)rod([[x-.035,1.096,2.24+j*.047],[x+.035,1.096,2.24+j*.047]],.005,shut,satin,6);
  twin(()=>{
   line(bonnet,[[2.81,.38],[3.65,.38],[3.68,.04]],.005,shut,satin,.009);
   // Rounded ends and a painted upper return on each hinged deck slot.
   for(let j=0;j<6;j++){
    const d=3.76+j*.041;
    const slot=(u,k,h)=>bonnet(d+k*(.009-.007*u**12),.18+.15*u,h);
    const run=range(pick(18,12,8,5),u=>2*u-1);
    grid(g,run.map(u=>[slot(u,-1,.011),slot(u,1,.011)]),shut,satin,true);
    grid(g,run.map(u=>[slot(u,1,.011),slot(u,1.36,.014),slot(u,2,-.002)]),paint,PAINT,true);
   }
  });
 }
 // Original broad cast tail with body-coloured lamp circles and twin shallow
 // metal exhaust tips; original zinc lower body not modern trim.
 twin(()=>{if(hi)t.disc(stern,.54,.50,.006,[[.065,.058,.002,paint,PAINT],[.058,.051,.004,shut,satin],[.051,.001,.004,paint,PAINT]],.84);exhaust(t,.34);});
 box(0,.25,2.20,1.45,.037,3.80,cast,m);
 if(hi){const{hoop}=parts26(t.kit);for(let k of[0,1]){let r=k?G.rR:G.rF;hoop(t.ctx,k,[[r-.016,.001],[r-.018,.0035],[r-.032,.0035],[r-.034,.001]],[.61,.016,.023],t.kit.enamel);}}
}});
function exhaust(t,x){
 const tip=[x,.304,L-.035],n=t.pick(28,18,12,8);
 t.drum(tip,'z',[[.042,-.045],[.049,.012],[.047,.038],[.042,.044],[.032,.044],[.029,.040]],cast,t.kit.METAL,n);
 t.drum(tip,'z',[[.029,.040],[.028,.027],[.001,.025]],black,t.satin,n);
}
export const pack={...base,openers:(kit,api)=>({[key]:(ctx,parts)=>{
 const{S}=ctx,r=ctx.G.rR;api.carve(ctx,[{pick:([x,y,d],i)=>i<parts.cabin&&Math.abs(x)<.76&&y<S.floor(d)+.017&&d>E-.02&&d<L-.14},
 {pick:(c,i)=>(i<parts.cabin||i>=parts.features)&&!(i>=parts.features&&(c[1]<.276||c[2]>L-.10&&Math.abs(Math.abs(c[0])-.34)<.055&&c[1]<.36||Math.abs(c[0])<.72&&(c[1]<.34&&c[2]<E+.55||Math.hypot(c[1]-r,c[2]-Z)<.15&&Math.abs(c[0])<.70))),cut:[[0,0,-1,-E],[0,-1,0,-.246]],hinge:[7,0,.34,L-.12],back:(row,i)=>i<parts.cabin&&row[9]===kit.PAINTED&&row[12]>.84&&ctx.paint.every((c,j)=>Math.abs(row[6+j]-c)<1e-5)?[.014,cast,kit.METAL]:null}],kit);
 const{g,G,dz}=ctx,{box,rod,drum,form}=api.tools(ctx),{grid,range}=kit,m=kit.METAL;
 box(0,.285,3.52,1.35,.045,1.53,cast,m);box(0,.452,E+.025,1.22,.35,.075,cast,m);box(0,.46,3.18,.52,.23,.81,cast,m);
 kit.pair(g,()=>{form(.24,[[2.81,.10,.49,.65],[2.95,.17,.50,.72],[3.43,.16,.48,.70],[3.58,.10,.48,.64]],cast,m,{seg:18,e:3.3});for(let j=0;j<4;j++)drum([.18,.713,2.98+j*.12],'y',[[.022,-.02],[.032,-.02],[.033,.025],[.02,.025],[.015,.010]],cast,m,16);rod([[.33,.56,2.94],[.44,.48,3.18],[.45,.40,4.07]],.034,cast,m,10);
 const R=G.rR+.024;grid(g,range(19,u=>{let q=mix(-Math.PI/2,Math.PI/2,u),d=Z+R*Math.sin(q),y=G.rR+R*Math.cos(q);return[[.43,y,dz(d)],[.62,y,dz(d)]]}),cast,m,true);});
 form(0,[[3.52,.17,.35,.55],[3.75,.22,.34,.63],[3.97,.21,.34,.57],[4.16,.14,.34,.49]],cast,m,{seg:18,e:3.5});rod([[-.70,.34,L-.12],[.70,.34,L-.12]],.032,cast,m,10);box(0,.44,4.23,.16,.13,.13,cast,m);
 }})};
