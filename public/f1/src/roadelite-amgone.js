// JJY48 Elite 64 metallic silver AMG ONE: independently measured silhouette
// from Mattel's side, top and front/rear photos. Fixed carbon fin, central
// triple exhaust, deep fascia, turquoise sill and brake calipers.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
const L=4.76,F=.99,WB=2.72,Z=F+WB,key='elite-jjy48';
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.087,crisp:.009,clearance:.024,ownDoors:true,valley:true,eye:.15,shoulder:[.12,.09],sill:.132,flare:[0,.5,.6],arches:[[.366,.012,0,1],[.378,.014,0,1]],
 body:[[0,.354,.390,.78],[.055,.38,.427,.865],[.15,.423,.494,.932],[.26,.465,.563,.976],[.44,.495,.635,.989],[.68,.523,.713,.996],[.90,.553,.775,.997],[.99,.568,.792,1.001],[1.18,.598,.791,.988],[1.43,.653,.750,.936],[1.60,.727,.755,.885],[1.82,.751,.761,.877],[2.09,.76,.765,.888],[2.36,.76,.758,.900],[2.62,.747,.790,.946],[2.87,.752,.849,.976],[3.12,.757,.867,.990],[3.39,.759,.873,1.018],[3.71,.755,.858,1.019],[4.00,.71,.812,1.009],[4.24,.663,.742,.984],[4.52,.592,.673,.967],[4.68,.548,.625,.935],[4.76,.513,.591,.905]],
 nose:[[.127,.04],[.17,.008],[.22,.008],[.30,.013],[.38,.034],[.43,.049]],tail:[[.155,.041],[.22,.012],[.30,.018],[.38,.027],[.45,.018],[.53,.023],[.60,.049]],sweep:[.13,.075],
 roof:[[1.46,.73],[1.59,.823],[1.76,.984],[1.96,1.126],[2.15,1.159],[2.38,1.184],[2.65,1.181],[2.88,1.136],[3.09,1.040],[3.32,.892],[3.55,.805]],
 pull:.09,cabin:{a:1.46,b:2.06,c:2.75,d:3.57,base:.699,roof:.495,door:2.69,quarter:2.96,drop:.11,crown:.038,round:.105,blend:.27,margin:[.93,.78],trim:.014,header:.034,frit:.88},seat:2.31,trimming:['#191c20','#30333a'],columns:18,
 shoulderAt(d){const f=smooth((d+.02)/.18)*smooth((1.5-d)/.4),r=smooth((d-2.53)/.5)*smooth((L-d)/.36);return [.076+.091*f+.082*r,.064+.073*f+.074*r];},
 bonnet(d,x,{yc,yh}){const f=smooth((d-.02)/.35)*smooth((1.54-d)/.40),r=smooth((d-2.8)/.35)*smooth((L-d)/.45);const h=mix(yc,yh,smooth((Math.abs(x)-.30)/.45))+.018*bump(x-.70,.145)*f+.009*bump(x-.70,.19)*r;const cover=Math.max(...[F,Z].map(a=>smooth((d-a+.55)/.17)*smooth((a+.55-d)/.17))),archTop=mix(yc,yh,smooth((x-.21)/.315));return mix(h,Math.max(h,archTop),cover);},
 sideWidth(d,y,{w,t,top,axles}){return w-.040*t*t+.016*bump(y-.42,.095)-.083*smooth((d-1.4)/.32)*smooth((2.85-d)/.38)*bump(y-.57,.21)+lipOver(axles,d,y,top,.015);},hem:(d,open)=>Math.max(open,.015*(1-smooth(d/.25)),.045*smooth((d-4.40)/.25)),floor:d=>mix(.13,.17,smooth((d-4.22)/.44))
},[.3390,.3615])(WB);
const wheel={...five,count:14,width:.0135,tone:'#35383c',cap:'#35383c',lip:.018,dish:.020,taper:[1.17,.92,1.12,1.48],bright:true,polished:false,caliper:'#00b6aa',hub:true};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,ctx,hi,close,far,dz,paint,PAINT,prow,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,crate,mirror,handle,shut,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,C}=t,black=[.018,.019,.025],carbon=[.009,.011,.014],turq=[.015,.51,.47],metal=[.51,.53,.54];
 // AMG's front uses a low central black mouth and two very large sculpted
 // side intake pods. Curved silver surround and black louvers are separate.
 beam(prow,.90,[[.13,-.015],[.145,.047],[.185,.059],[.213,.028],[.218,-.01]],x=>[.008*smooth(x/.9),.018*smooth(x/.8),1],[black,satin]);
 mouth(prow,[[-.01,.239,.388],[.30,.239,.39],[.40,.257,.375],[.46,.301,.336]],.004,[ink,grille],.015);
 twin(()=>{
  blob(prow,[[.46,.20,.28],[.54,.215,.39],[.65,.22,.45],[.79,.24,.465],[.88,.26,.39],[.92,.29,.33]],black,grille,.012,{n:pick(22,16,9,4),across:5,r0:.021,r1:.038,rim:[.009,paint,PAINT,.008]});
  if(hi)for(let k=0;k<4;k++)line(prow,[[.58,.250+k*.041],[.79,.265+k*.038]],.007,carbon,satin,.025);
  // Slim sweep LED optical housings follow the bonnet curvature; separate
  // black inner recess, silver clear lens and three individual emitters.
  const pts=[[.26,.64,.67],[.33,.63,.74],[.45,.67,.79],[.56,.72,.82],[.64,.77,.80]];
  blob(bonnet,pts,black,seal,.004,{n:hi?18:7,across:hi?5:2,r0:.035,r1:.035});blob(bonnet,[[.29,.655,.685],[.35,.65,.73],[.46,.695,.775],[.57,.744,.795],[.61,.767,.79]],[.42,.46,.50],LENS,.008,{n:hi?18:7,across:hi?4:2,r0:.025,r1:.03});
  if(hi)for(const [d,x] of [[.34,.68],[.43,.73],[.53,.77]])line(bonnet,[[d,x-.021],[d+.051,x+.014]],.006,[.88,.91,.93],LENS,.012);
  // Arched front fender vents and rear haunch radiator intakes are set into
  // the side rather than pasted upon a flat door panel.
  if(hi)for(let k=0;k<4;k++)line(bonnet,[[.83+k*.104,.66],[.88+k*.104,.815]],.009,black,grille,.005);
  blob(side,[[2.59,.29,.36],[2.69,.30,.50],[2.83,.32,.63],[2.94,.39,.65],[3.00,.50,.60]],ink,grille,.008,{n:pick(18,12,8,5),across:4,r0:.028,r1:.044});
  if(hi){line(side,[[1.51,.754],[1.48,.53],[1.54,.26],[2.47,.24],[2.68,.46],[2.77,.72]],.0038,shut,seal,.006);line(side,[[1.52,.23],[2.46,.218],[2.76,.246]],.022,turq,satin,.014);line(side,[[2.96,.71],[3.18,.84]],.009,black,grille,.005);}
  box(.70,.78,1.62,.15,.063,.105,carbon,satin);rod([[.59,.75,1.64],[.70,.78,1.62]],.013,carbon,satin,hi?9:5);
  blob(stern,[[.43,.545,.583],[.63,.55,.586],[.79,.545,.583],[.85,.55,.567]],ruby,LIGHT,.006,{n:hi?18:7,across:3,r0:.009,r1:.012});
  if(hi)line(stern,[[.47,.563],[.71,.566],[.83,.550]],.006,[.80,.045,.025],LIGHT,.010);
  blob(stern,[[.45,.275,.535],[.65,.282,.528],[.82,.31,.51],[.90,.35,.47]],ink,grille,.007,{n:hi?14:5,across:3,r0:.028,r1:.047});
 });
 // Roof-mounted ram intake and full carbon longitudinal dorsal fin.
 g.loft([[2.25,.18,1.17,1.23],[2.42,.18,1.175,1.29],[2.68,.14,1.15,1.29],[2.92,.09,1.04,1.25],[3.15,.065,.93,1.22]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:2.8})),{seg:pick(24,16,10,6),sub:1,c:carbon,m:satin});
 g.plateX(0,[[dz(2.63),1.20],[dz(2.93),1.26],[dz(3.20),1.18],[dz(3.69),1.035],[dz(4.25),.85],[dz(4.42),.81],[dz(3.23),.89]],.040,carbon,satin);
 // Carbon rear engine cover follows the actual deck/roof slope closely.
 // It is one continuous thin skin with a light central dorsal split, not two
 // protruding tubes. Inset louvers are aligned to the sampled shell.
 for(const sign of [-1,1]){const at=(d,x,l)=>{const p=bonnet(d,Math.abs(x),l);return [sign*Math.abs(p[0]),p[1],p[2]];};const n=pick(24,17,10,5);grid(g,range(n,u=>{const d=mix(3.18,4.44,u),w=mix(.42,.59,smooth(u/.40))*(1-.20*smooth((u-.72)/.28));return range(pick(12,8,5,3),v=>at(d,mix(.05,w,v),.008));}),carbon,satin,sign>0);if(hi)for(let i=0;i<8;i++){const d=3.21+i*.132;line((u,v,l)=>at(u,v,l),[[d,.11],[d+.019,.45]],.008,black,grille,.016);}}
 // A single central exhaust and its two smaller bypass pipes.
 drum([0,.31,L+.015],'z',[[.082,-.17],[.081,.018],[.071,.037],[.06,.037],[.059,-.055]],...chrome,pick(32,22,13,8));
 if(hi)for(const s of [-1,1])drum([s*.127,.34,L+.002],'z',[[.032,-.112],[.032,.023],[.026,.026],[.022,-.033]],...chrome,pick(20,14,8,5));
 if(hi){beam(stern,.85,[[.15,-.018],[.17,.045],[.21,.062],[.229,.03],[.238,-.014]],()=>[0,0,1],[carbon,satin]);for(const x of [-.7,-.48,-.24,.24,.48,.7])g.plateX(x,[[dz(4.02),.139],[dz(4.75),.151],[dz(4.76),.266],[dz(4.28),.193]],.024,black,satin);box(0,.135,2.40,1.49,.027,2.58,black,satin);}
}});
