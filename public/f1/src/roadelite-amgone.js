// JJY48 Elite 64 metallic silver AMG ONE: independently measured silhouette
// from Mattel's side, top and front/rear photos. Fixed carbon fin, central
// triple exhaust, deep fascia, turquoise sill and brake calipers.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
const L=4.76,F=.99,WB=2.72,Z=F+WB,key='elite-jjy48';
const shape=fit({...shell,thin:false,front:F,length:L,fairing:.087,crisp:.009,clearance:.024,ownDoors:true,valley:true,eye:.15,shoulder:[.12,.09],sill:.132,flare:[0,.5,.6],arches:[[.366,.012,0,1],[.378,.014,0,1]],
 body:[[0,.416,.435,.78],[.055,.438,.472,.865],[.15,.469,.529,.932],[.26,.489,.580,.976],[.44,.495,.635,.989],[.68,.523,.713,.996],[.90,.553,.775,.997],[.99,.568,.792,1.001],[1.18,.598,.791,.988],[1.43,.653,.750,.936],[1.60,.727,.755,.885],[1.82,.751,.761,.877],[2.09,.76,.765,.888],[2.36,.76,.758,.900],[2.62,.747,.790,.946],[2.87,.752,.849,.976],[3.12,.757,.867,.990],[3.39,.759,.873,1.018],[3.71,.755,.858,1.019],[4.00,.71,.812,1.009],[4.24,.677,.755,.984],[4.52,.646,.714,.967],[4.68,.662,.700,.935],[4.76,.675,.710,.905]],
 relief(x,y,dir){const w=(a,b,k)=>smooth((y-a)/k)*(1-smooth((y-b)/k));const pod=smooth((x-.41)/.10)*(1-smooth((x-.87)/.10));if(dir<0)return -.045*(1-smooth((x-.38)/.11))*w(.21,.35,.035)-.044*pod*w(.22,.44,.065);return -.065*pod*w(.23,.46,.045)-.035*(1-smooth((x-.29)/.1))*w(.23,.39,.045);},
 nose:[[.127,.04],[.17,.008],[.22,.008],[.30,.013],[.38,.034],[.43,.049]],tail:[[.155,.041],[.22,.012],[.30,.018],[.38,.027],[.45,.018],[.53,.023],[.60,.049]],sweep:[.13,.075],
 roof:[[1.27,.73],[1.45,.845],[1.64,.96],[1.82,1.067],[1.98,1.129],[2.19,1.151],[2.38,1.159],[2.65,1.150],[2.88,1.116],[3.09,1.065],[3.32,.984],[3.55,.873],[3.66,.81]],
 pull:.09,cabin:{a:1.27,b:1.98,c:2.74,d:3.66,base:.699,roof:.49,door:2.67,quarter:3.15,lean:.062,drop:.20,crown:.037,round:.105,blend:.30,margin:[.91,.78],trim:.020,header:.068,frit:.88,closed:true,screenInset:[[.045,.94]],glassTint:'#5c594e',separateGlazing:{inset:.018,lip:.008},
 sideProfile:[[1.72,.804,.804],[1.78,.804,.825],[1.86,.803,.888],[1.97,.800,.957],[2.09,.789,1.001],[2.23,.786,1.015],[2.43,.785,1.012],[2.60,.785,.997],[2.71,.787,.984],[2.85,.798,.950],[2.99,.823,.912],[3.10,.851,.879],[3.15,.864,.864]]},seat:2.31,trimming:['#191c20','#30333a'],columns:18,
 shoulderAt(d){const f=smooth((d+.02)/.18)*smooth((1.5-d)/.4),r=smooth((d-2.53)/.5)*smooth((L-d)/.36);return [.076+.091*f+.082*r,.064+.073*f+.074*r];},
 bonnet(d,x,{yc,yh}){const f=smooth((d-.02)/.35)*smooth((1.54-d)/.40),r=smooth((d-2.8)/.35)*smooth((L-d)/.45);const h=mix(yc,yh,smooth((Math.abs(x)-.30)/.45))+.018*bump(x-.70,.145)*f+.009*bump(x-.70,.19)*r;const cover=Math.max(...[F,Z].map(a=>smooth((d-a+.55)/.17)*smooth((a+.55-d)/.17))),archTop=mix(yc,yh,smooth((x-.21)/.315));return mix(h,Math.max(h,archTop),cover);},
 sideWidth(d,y,{w,t,top,axles}){return w-.040*t*t+.016*bump(y-.42,.095)-.083*smooth((d-1.4)/.32)*smooth((2.85-d)/.38)*bump(y-.57,.21)+lipOver(axles,d,y,top,.015);},hem:(d,open)=>Math.max(open,.015*(1-smooth(d/.25)),.045*smooth((d-4.40)/.25)),floor:d=>mix(.13,.17,smooth((d-4.22)/.44))
},[.3390,.3615])(WB);
const wheel={...five,count:10,lace:1,width:.0125,tone:'#35383c',cap:'#35383c',lip:.018,dish:.020,taper:[1.17,.92,1.12,1.48],bright:false,polished:false,unpolished:true,caliper:'#00b6aa',hub:true};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,ctx,kit,hi,close,far,dz,paint,PAINT,prow,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,crate,mirror,handle,shut,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,C}=t,black=[.018,.019,.025],carbon=[.009,.011,.014],turq=[.015,.51,.47],metal=[.51,.53,.54];
 // AMG's front uses a low central black mouth and two very large sculpted
 // side intake pods. Curved silver surround and black louvers are separate.
 beam(prow,.90,[[.13,-.015],[.145,.047],[.185,.059],[.213,.028],[.218,-.01]],x=>[.008*smooth(x/.9),.018*smooth(x/.8),1],[black,satin]);
 mouth(prow,[[-.01,.219,.343],[.30,.222,.350],[.40,.242,.338],[.46,.289,.316]],.009,[ink,grille],.021);
 twin(()=>{
  blob(prow,[[.43,.228,.35],[.50,.215,.413],[.62,.212,.444],[.74,.224,.456],[.85,.250,.414],[.91,.290,.355]],black,grille,.025,{n:pick(22,16,9,4),across:5,r0:.021,r1:.038,rim:[.010,paint,PAINT,.020]});
  if(hi)for(let k=0;k<3;k++)line(prow,[[.54,.262+k*.045],[.78,.277+k*.040]],.008,carbon,satin,.030);
  // Slim sweep LED optical housings follow the bonnet curvature; separate
  // black inner recess, silver clear lens and three individual emitters.
  const pts=[[.23,.63,.68],[.32,.60,.76],[.43,.61,.81],[.55,.67,.83],[.66,.75,.81]];
  blob(bonnet,pts,black,seal,.004,{n:hi?18:7,across:hi?5:2,r0:.035,r1:.035});blob(bonnet,[[.26,.645,.685],[.34,.625,.745],[.44,.64,.785],[.55,.70,.813],[.63,.757,.799]],[.34,.36,.38],LENS,.013,{n:hi?18:7,across:hi?4:2,r0:.025,r1:.03});
  if(hi){for(const [d,x] of [[.34,.67],[.43,.70],[.53,.75]])line(bonnet,[[d,x-.028],[d+.051,x+.023]],.010,[.90,.91,.93],LENS,.022);line(bonnet,[[.285,.662],[.39,.632],[.49,.662],[.59,.729],[.63,.784]],.0035,[.80,.82,.84],LENS,.022);}
  // Arched front fender vents and rear haunch radiator intakes are set into
  // the side rather than pasted upon a flat door panel.
  if(hi)for(let k=0;k<4;k++)line(bonnet,[[.83+k*.104,.66],[.88+k*.104,.815]],.009,black,grille,.005);
  blob(side,[[1.38,.20,.25],[1.48,.20,.47],[1.58,.19,.45],[1.72,.18,.37],[1.86,.18,.26]],ink,grille,.009,{n:pick(18,12,8,5),across:4,r0:.018,r1:.018});blob(side,[[2.70,.19,.24],[2.82,.19,.29],[2.98,.18,.34],[3.16,.18,.39],[3.22,.19,.28]],ink,grille,.009,{n:pick(18,12,8,5),across:4,r0:.018,r1:.018});
  if(hi){line(side,[[1.51,.754],[1.48,.53],[1.54,.26],[2.47,.24],[2.68,.46],[2.77,.72]],.0038,shut,seal,.006);line(side,[[1.52,.23],[2.46,.218],[2.76,.246]],.022,turq,satin,.014);line(side,[[2.96,.71],[3.18,.84]],.009,black,grille,.005);}
  rod([[.64,.75,1.63],[.80,.85,1.74]],.020,carbon,satin,hi?9:5);g.loft([[1.68,.055,.857,.897],[1.72,.16,.839,.925],[1.79,.18,.833,.925],[1.84,.12,.851,.909],[1.87,.035,.869,.89]].map(([d,w,bot,top])=>({x:.81,z:dz(d),w,bot,top,e:2.2})),{seg:pick(18,12,8,5),sub:1,c:paint,m:PAINT});
  blob(stern,[[.38,.548,.584],[.58,.550,.589],[.77,.544,.588],[.89,.535,.573]],black,seal,.009,{n:hi?18:7,across:4,r0:.010,r1:.012});blob(stern,[[.41,.553,.578],[.60,.556,.583],[.77,.550,.582],[.87,.541,.568]],ruby,LIGHT,.015,{n:hi?18:7,across:3,r0:.008,r1:.009});
  if(hi)line(stern,[[.47,.563],[.71,.566],[.83,.550]],.006,[.80,.045,.025],LIGHT,.010);
  blob(stern,[[.38,.29,.425],[.50,.269,.505],[.69,.263,.526],[.83,.291,.507],[.90,.35,.471]],ink,grille,.028,{n:hi?14:5,across:3,r0:.028,r1:.041,rim:[.012,black,satin,.039]});
 });
 // Separate carbon bonnet insert, curved sweep under the windshield.
 const carbonM=kit.CARBON;
 if(!far){const hood=(d,x,l)=>bonnet(d,x,l);
  const w=d=>.53*Math.sqrt(Math.max(0,1-((d-1.285)/.49)**2));
  grid(g,range(pick(24,15,9,4),u=>{const d=mix(.79,1.29,u);return range(pick(20,12,8,4),v=>hood(d,(2*v-1)*w(d),.010));}),carbon,carbonM);
  if(hi)for(const sign of [-1,1])for(let j=0;j<4;j++)line(hood,[[.94+j*.077,sign*.07],[1.02+j*.068,sign*.28]],.007,black,grille,.015);
 }
 // Roof-mounted ram intake and full carbon longitudinal dorsal fin.
 g.loft([[2.25,.18,1.17,1.23],[2.42,.18,1.175,1.29],[2.68,.14,1.15,1.29],[2.92,.09,1.04,1.25],[3.15,.065,.93,1.22]].map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:2.8})),{seg:pick(24,16,10,6),sub:1,c:carbon,m:satin});
 g.plateX(0,[[dz(2.45),1.27],[dz(2.90),1.245],[dz(3.43),1.19],[dz(3.95),1.154],[dz(4.25),1.145],[dz(4.15),1.06],[dz(4.10),.98],[dz(4.30),.86],[dz(3.44),.90],[dz(2.78),1.10]],.045,carbon,satin);
 // Carbon rear engine cover follows the actual deck/roof slope closely.
 // It is one continuous thin skin with a light central dorsal split, not two
 // protruding tubes. Inset louvers are aligned to the sampled shell.
 for(const sign of [-1,1]){const at=(d,x,l)=>{const p=bonnet(d,Math.abs(x),l);return [sign*Math.abs(p[0]),p[1],p[2]];};const n=pick(24,17,10,5);grid(g,range(n,u=>{const d=mix(3.62,4.47,u),w=mix(.47,.57,smooth(u/.40))*(1-.15*smooth((u-.72)/.28));return range(pick(12,8,5,3),v=>at(d,mix(.05,w,v),.008));}),carbon,kit.CARBON,sign>0);if(hi)for(let i=0;i<6;i++){const d=3.63+i*.132;line((u,v,l)=>at(u,v,l),[[d,.11],[d+.019,.45]],.008,black,grille,.016);}}
 // The casting has a black roof engine cover, a real integrated rear lip
 // and a continuous dark fascia rather than an exposed clear rear window.
 if(!far){
  const n=pick(22,14,8,4),screen=ctx.screen;
  for(const sign of [-1,1]){
   if(hi)for(let i=0;i<6;i++){const t=.14+i*.133;const pts=range(8,u=>{const p=screen(2,t,.13+.68*u);return [sign*Math.abs(p[0]),p[1]+.017,p[2]];});g.tube(pts,.0055,.004,{sides:5,c:black,m:grille});}
  }
 }
 beam(stern,.81,[[.19,.004],[.21,.014],[.235,.018],[.248,.004]],x=>[.008*smooth(x/.8),.002,1],[black,carbonM]);
 // Integral small upturned rear lip, its underside joins the rear deck.
 g.wing({x0:-.88,x1:.88,z:dz(4.67),y:.703,chord:.125,aoa:.10,th:.12,camber:.014,te:.15,steps:pick(10,6,4,2),c:carbon,m:carbonM});
 // A single central exhaust and its two smaller bypass pipes.
 drum([0,.31,L+.015],'z',[[.082,-.17],[.081,.018],[.071,.037],[.06,.037],[.059,-.055]],...chrome,pick(32,22,13,8));
 if(close)drum([0,.31,L+.015],'z',[[.059,-.035],[.001,-.035]],black,satin,pick(22,14,8,5));
 if(hi)for(const s of [-1,1])drum([s*.046,.220,L+.002],'z',[[.032,-.112],[.032,.023],[.026,.026],[.022,-.033]],...chrome,pick(20,14,8,5));
 if(hi){beam(stern,.85,[[.15,-.018],[.17,.045],[.21,.062],[.229,.03],[.238,-.014]],()=>[0,0,1],[carbon,satin]);for(const x of [-.7,-.48,-.24,.24,.48,.7])g.plateX(x,[[dz(4.02),.139],[dz(4.75),.151],[dz(4.76),.266],[dz(4.28),.193]],.024,black,satin);box(0,.135,2.40,1.49,.027,2.58,black,satin);}
}});
