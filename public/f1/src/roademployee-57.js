// 1989 Employee Holiday '57 Chevy, the original 1984 blackwall casting.
// HCN D1 white and D2 chrome are distinct original physical releases on the
// same metal tool; this is not the low stock 1957 RLC or a later gasser retool.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
const L=4.90,F=.90,WB=2.89,Z=F+WB;
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.075,crisp:.011,clearance:.038,ownDoors:true,eye:.11,shoulder:[.092,.075],sill:.270,flare:[0,.5,.6],arches:[[.403,.013,0,1],[.432,.014,0,1]],
 body:[[0,.691,.681,.856],[.08,.733,.716,.878],[.24,.769,.745,.901],[.50,.806,.778,.936],[.90,.834,.805,.962],[1.22,.860,.836,.954],[1.56,.881,.855,.936],[1.84,.898,.878,.924],[2.22,.911,.892,.922],[2.70,.918,.906,.923],[3.02,.921,.929,.932],[3.30,.921,.954,.949],[3.55,.924,1.035,.968],[3.79,.928,1.108,.976],[4.06,.938,1.166,.977],[4.33,.939,1.157,.962],[4.62,.922,1.115,.931],[4.90,.889,1.072,.895]],
 nose:[[.305,.061],[.38,.026],[.45,.019],[.52,.011],[.61,.018],[.675,.024]],tail:[[.37,.056],[.47,.013],[.56,.015],[.65,.020],[.76,.015],[.90,.032],[1.07,.050]],sweep:[.075,.035],
 roof:[[1.54,.995],[1.70,1.102],[1.89,1.285],[2.05,1.398],[2.27,1.461],[2.56,1.48],[2.90,1.472],[3.08,1.437],[3.23,1.326],[3.40,1.185],[3.53,1.10]],pull:.067,
 cabin:{a:1.50,b:2.06,c:3.12,d:3.56,base:.744,roof:.615,door:2.93,quarter:3.19,drop:.13,crown:.035,round:.095,blend:.23,margin:[.925,.77],trim:.018,header:.044,glassTint:'#b42c36',frit:.90},
 seat:2.39,trimming:['#54292d','#341f23',true],columns:14,
 lid:{start:.56,end:1.27,half:()=>.31,open:.51},
 bonnet(d,x,{yc,yh,f}){const fin=smooth((d-3.2)/.66);return mix(yc,yh,f*f)+.006*bump(x,.035)*smooth((d-.14)/.28)-.008*fin*bump(x-.70,.16);},
 shoulderAt(d){const fin=smooth((d-3.12)/.72);return [mix(.088,.071,fin),mix(.075,.045,fin)];},
 sideWidth(d,y,{w,t,top,axles}){return w-.041*t*t+.015*bump(y-.74,.095)+lipOver(axles,d,y,top,.018);},
 hem:(d,open)=>Math.max(open,.041*(1-smooth(d/.30)),.042*smooth((d-4.55)/.32)),floor:d=>mix(.24,.30,smooth((d-4.48)/.34))
},[.35925,.36825])(WB);
const wheel={...five,count:5,width:.039,tone:'#c4c5c4',cap:'#aaa9a9',lip:.023,dish:.025,taper:[1.35,.9,1.0,1.47],bright:true,polished:true,caliper:'#3a3838',hub:true};
function one(key){return tailor(key,{shape,wheel,parts:t=>{
 const {ctx,g,G,hero,close,hi,far,dz,paint,PAINT,bonnet,side,prow,stern,screen,twin,grid,range,pick,line,blob,beam,crate,mouth,box,rod,drum,disc,handle,trim,shut,ink,satin,grille,seal,chrome,bright,silver,LIGHT,LENS,ruby,C}=t;
 // Era-specific chrome front fascia (no modern mesh insert), quad trim.
 beam(prow,.90,[[.315,-.012],[.328,.037],[.387,.065],[.436,.040],[.45,-.008]],x=>[.016*smooth(x/.88),.010*smooth(x/.88),1],chrome);
 mouth(prow,[[-.02,.447,.625],[.40,.447,.625],[.65,.456,.622],[.77,.475,.615]],.009,[ink,grille],.006);
 if(hi)crate(prow,.695,.454,.615,5,15,{l:.015,w:.004,c:[chrome[0],chrome[1]]});
 twin(()=>{
  // Two round independent lamps, beneath protruding polished shrouds.
  for(const x of [.655,.805])disc(prow,x,.590,.016,[[.081,.073,.004,...chrome],[.073,.061,.008,[.78,.79,.80],LENS],[.061,.012,.015,[.85,.84,.81],LENS]]);
  if(hi)line(prow,[[.62,.665],[.85,.666]],.012,...chrome,.011);
  blob(prow,[[.62,.472,.511],[.76,.472,.511]], [1,.43,.018],LENS,.020,{n:hi?10:5,across:3,r0:.009,r1:.009});
  // Tall white/chrome tail fins sweep above the painted rear quarter;
  // sculpted taillight in the pointed red/chrome tip.
  blob(stern,[[.712,.695,.840],[.80,.708,.879],[.842,.735,.884]],ruby,LIGHT,.020,{n:hi?13:6,across:3,r0:.008,r1:.012,rim:[.006,...chrome,.012]});
  if(hi){line(side,[[3.05,.86],[3.55,.912],[4.14,1.065],[4.66,1.06],[4.86,1.00]],.009,...chrome,.006);line(side,[[1.60,.858],[2.03,.886],[2.91,.899]],.008,...chrome,.006);}
  if(!far){line(side,[[1.58,.893],[1.57,.64],[1.60,.37],[1.65,.31],[2.97,.31],[3.03,.57],[3.04,.91]],.0045,shut,seal,.004);}
 });
 beam(stern,.88,[[.397,-.012],[.407,.035],[.469,.066],[.511,.036],[.526,0]],()=>[0,0,1],chrome);
 if(hi)handle(2.75,.81,chrome);
 // Hood cutout and permanently exposed chrome engine. No fictional opening
 // feature: the eight individual short chrome velocity stacks are molded.
 box(0,.69,.915,.54,.32,.57,chrome[0],chrome[1]);box(0,.883,.916,.59,.09,.67,silver[0],silver[1]);
 twin(()=>{for(let j=0;j<4;j++){const d=.70+j*.132;drum([.151,.929,d],'y',[[.048,-.025],[.048,.142],[.065,.167],[.065,.190],[.054,.190],[.040,.146]],...chrome,pick(20,13,8,6));if(hi)rod([[.24,.83,d],[.32,.78,d],[.36,.73,d+.035]],.019,...silver,8);}});
 if(!far){box(0,.258,2.55,1.50,.03,2.54,ink,satin);twin(()=>{line(side,[[1.44,.28],[1.83,.264],[3.23,.265]],.017,...chrome,.014);drum([.56,.313,L-.02],'z',[[.042,-.25],[.042,.06],[.036,.075],[.028,.04]],...chrome,pick(16,10,8,6));});}
}})}
const a=one('employee-1989-57chevy-d1'),b=one('employee-1989-57chevy-d2');
export const pack={shapes:{...a.shapes,...b.shapes},wheels:{...a.wheels,...b.wheels},features:kit=>({...a.features(kit),...b.features(kit)}),openers:()=>({})};
